// @vitest-environment node
import {beforeAll,afterAll,describe,it,expect} from 'vitest';
import type {PGlite} from '@electric-sql/pglite';
import {testDb,createUser,asUser} from './db';
let db:PGlite;
beforeAll(async()=>{db=await testDb();},60000);
afterAll(async()=>{await db?.close();});
describe('Only the two approved verified email accounts can administer the website',()=>{
 it('An unverified approved account does not receive admin access',async()=>{const id=await createUser(db,'parkopengineering@gmail.com');const result=await db.query('select role from user_roles where user_id=$1',[id]);expect(result.rows).toEqual([]);});
 it('Each approved account receives admin access only after email verification',async()=>{for(const email of ['parkopengineering@gmail.com','obenga160@gmail.com']){const id=await createUser(db,email);await db.query('update auth.users set email_confirmed_at=now() where id=$1',[id]);const result=await asUser(db,id,tx=>tx.query('select public.has_role($1,\'admin\') as allowed',[id]));expect(result.rows).toEqual([{allowed:true}]);}});
 it('A different verified account cannot edit website content or grant itself an admin role',async()=>{const id=await createUser(db,'visitor@example.test');await db.query('update auth.users set email_confirmed_at=now() where id=$1',[id]);await expect(asUser(db,id,tx=>tx.query("insert into website_content(key,value)values('text:blocked','Blocked')"))).rejects.toThrow();await expect(asUser(db,id,tx=>tx.query("insert into user_roles(user_id,role)values($1,'admin')",[id]))).rejects.toThrow();});
 it('An approved admin can save website text, collections, and property listings',async()=>{const id=await createUser(db,'obenga160@gmail.com');await db.query('update auth.users set email_confirmed_at=now() where id=$1',[id]);await asUser(db,id,async tx=>{await tx.query("insert into website_content(key,value)values('text:test','Updated wording')");await tx.query("insert into website_collections(key,items)values('team','[]')");await tx.query("insert into for_sale_ads(title,description_text)values('New property','Description')");});const result=await asUser(db,id,tx=>tx.query("select value from website_content where key='text:test'"));expect(result.rows).toEqual([{value:'Updated wording'}]);});
});
describe('Only one active property listing can trigger the homepage announcement',()=>{
 it('An admin cannot feature a second active listing while the first is featured',async()=>{await expect(db.query("insert into for_sale_ads(title,description_text,is_featured_popup)values('Second property','Description',true)")).rejects.toThrow(/unique|duplicate/i);});
 it('Visitors cannot read archived listings',async()=>{await db.query("insert into for_sale_ads(title,description_text,status)values('Archived property','Description','archived')");const result=await asUser(db,null,tx=>tx.query("select title from for_sale_ads where title='Archived property'"));expect(result.rows).toEqual([]);});
});
