import { createFileRoute } from '@tanstack/react-router';
import { AdminPortal } from '@/components/AdminPortal';
export const Route=createFileRoute('/_authenticated/admin')({head:()=>({meta:[{title:'Admin Portal | Parko Engineering'},{name:'robots',content:'noindex,nofollow'}]}),component:AdminPortal});
