import {describe,it,expect,vi,beforeEach} from 'vitest';
import {render,screen,fireEvent} from '@testing-library/react';
import {FeaturedPropertyPopup} from '@/components/FeaturedPropertyPopup';
import {PropertyListing} from '@/components/PropertyListing';
import type {SaleListing} from '@/lib/listings';
vi.mock('@tanstack/react-router',()=>({Link:({to,children,...props}:any)=><a href={to} {...props}>{children}</a>}));
const listing:SaleListing={id:'property',title:'Apartment Opportunity',description_text:'Five uncompleted apartments. Call to book a viewing.',status:'active',is_featured_popup:true,video_url_1:'https://example.com/1.mp4',video_url_2:'https://example.com/2.mp4',created_at:'2026-12-23'};
beforeEach(()=>sessionStorage.clear());
describe('Visitors can view the featured property announcement and dismiss it for the session',()=>{
 it('A new visitor sees the active featured property with two controlled videos and a contact link',async()=>{render(<FeaturedPropertyPopup listings={[listing]}/>);const dialog=await screen.findByRole('dialog');expect(dialog).toHaveTextContent(listing.title);expect(dialog).toHaveTextContent(listing.description_text);expect(dialog.querySelectorAll('video')).toHaveLength(2);dialog.querySelectorAll('video').forEach(video=>{expect(video.controls).toBe(true);expect(video.autoplay).toBe(false);});expect(screen.getByRole('link',{name:'Contact Us'})).toHaveAttribute('href','/contact');});
 it('A visitor sees every active featured property announcement in the homepage pop-up',async()=>{const second={...listing,id:'land',title:'Land Opportunity',description_text:'Land for sale.',video_url_1:'',video_url_2:''};render(<FeaturedPropertyPopup listings={[listing,second]}/>);const dialog=await screen.findByRole('dialog');expect(dialog).toHaveTextContent(listing.title);expect(dialog).toHaveTextContent(second.title);expect(dialog).toHaveTextContent(second.description_text);expect(screen.getAllByRole('link',{name:'Contact Us'})).toHaveLength(2);});
 it('A visitor who exits is not interrupted on returning home in the same session',async()=>{const view=render(<FeaturedPropertyPopup listings={[listing]}/>);await screen.findByRole('dialog');fireEvent.click(screen.getByRole('button',{name:'Exit'}));expect(screen.queryByRole('dialog')).not.toBeInTheDocument();view.unmount();render(<FeaturedPropertyPopup listings={[listing]}/>);expect(screen.queryByRole('dialog')).not.toBeInTheDocument();expect(sessionStorage.getItem('parko-property-dismissed')).toBe('true');});
 it('A visitor does not see an archived announcement',()=>{render(<FeaturedPropertyPopup listings={[{...listing,status:'archived'}]}/>);expect(screen.queryByRole('dialog')).not.toBeInTheDocument();});
 it('A visitor does not see a nonfeatured announcement',()=>{render(<FeaturedPropertyPopup listings={[{...listing,is_featured_popup:false}]}/>);expect(screen.queryByRole('dialog')).not.toBeInTheDocument();});
});
describe('Visitors can view property listings with both videos and contact the company',()=>{
 it('A visitor sees the full property description, both playable videos, and Contact Us',()=>{const {container}=render(<PropertyListing listing={listing}/>);expect(screen.getByRole('heading',{name:listing.title})).toBeVisible();expect(screen.getByText(listing.description_text)).toBeVisible();expect(container.querySelectorAll('video[controls]')).toHaveLength(2);expect(screen.getByRole('link',{name:'Contact Us'})).toHaveAttribute('href','/contact');});
});
