import {describe,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,waitFor} from '@testing-library/react';
import {QueryClient,QueryClientProvider} from '@tanstack/react-query';
import {AdminPortal} from '@/components/AdminPortal';
import {WebsiteContentProvider,ContentValue,ContentImage} from '@/components/WebsiteContent';
import {textKey} from '@/lib/website';
const mocks=vi.hoisted(()=>({load:vi.fn(),save:vi.fn(),text:vi.fn(),items:vi.fn(),website:vi.fn()}));
vi.mock('@tanstack/react-router',()=>({Link:({children,to,...props}:any)=><a href={to} {...props}>{children}</a>,useNavigate:()=>vi.fn()}));
vi.mock('@tanstack/react-start',()=>({useServerFn:(fn:unknown)=>fn}));
vi.mock('@/lib/admin.functions',()=>({getAdminData:mocks.load,saveListing:mocks.save,saveWebsiteContent:mocks.text,saveCollection:mocks.items}));
vi.mock('@/lib/website.functions',()=>({getWebsiteContent:mocks.website}));
vi.mock('@/integrations/supabase/client',()=>({supabase:{auth:{signOut:vi.fn()},storage:{from:vi.fn()}}}));
function wrap(child:React.ReactNode){return render(<QueryClientProvider client={new QueryClient({defaultOptions:{queries:{retry:false}}})}>{child}</QueryClientProvider>);}
describe('Admins can manage property listings and website text and media without changing layouts',()=>{
 it('An admin saves a new property with a description and both videos',async()=>{mocks.load.mockResolvedValue({listings:[],content:[],collections:[]});mocks.save.mockResolvedValue({saved:true});wrap(<AdminPortal/>);await screen.findByRole('heading',{name:'Add New Listing'});fireEvent.change(screen.getByLabelText('Title'),{target:{value:'New apartments'}});fireEvent.change(screen.getByLabelText('Full description'),{target:{value:'Five apartments'}});fireEvent.change(screen.getByLabelText('Video 1'),{target:{value:'https://example.com/one.mp4'}});fireEvent.change(screen.getByLabelText('Video 2'),{target:{value:'https://example.com/two.mp4'}});fireEvent.click(screen.getByRole('button',{name:'Save Listing'}));await waitFor(()=>expect(mocks.save.mock.calls[0]?.[0]).toEqual({data:expect.objectContaining({title:'New apartments',description_text:'Five apartments',video_url_1:'https://example.com/one.mp4',video_url_2:'https://example.com/two.mp4'})}));});
 it('An admin adds and saves a gallery item',async()=>{mocks.load.mockResolvedValue({listings:[],content:[],collections:[]});mocks.items.mockResolvedValue({saved:true});wrap(<AdminPortal/>);await screen.findByRole('heading',{name:'Add New Listing'});fireEvent.click(screen.getByRole('button',{name:/^Gallery$/}));fireEvent.click(screen.getByRole('button',{name:'Add Gallery Item'}));fireEvent.click(screen.getByRole('button',{name:'Save gallery'}));await waitFor(()=>expect(mocks.items.mock.calls[0]?.[0]).toEqual({data:{key:'gallery',items:expect.arrayContaining([expect.objectContaining({caption:'New gallery item'})])}}));});
 it('A visitor sees saved website text and media replacements in the existing page elements',async()=>{mocks.website.mockResolvedValue({content:{[textKey('Original heading')]:'Updated heading','media:test':'https://example.com/new.jpg'},collections:{}});wrap(<WebsiteContentProvider><h1><ContentValue value="Original heading"/></h1><ContentImage contentKey="media:test" src="https://example.com/old.jpg" alt="Site photo"/></WebsiteContentProvider>);expect(await screen.findByRole('heading',{name:'Updated heading'})).toBeVisible();expect(screen.getByRole('img',{name:'Site photo'})).toHaveAttribute('src','https://example.com/new.jpg');});
});
