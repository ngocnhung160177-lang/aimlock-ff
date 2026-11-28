import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";
export const store = () => getStore("aimlock-keys");
export const json = (data,status=200)=>new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json","Cache-Control":"no-store"}});
export const read = async req => {try{return await req.json()}catch{return {}}};
export const auth = req => {const h=req.headers.get("authorization")||"";const t=h.replace(/^Bearer\s+/i,"");const secret=process.env.ADMIN_TOKEN_SECRET||"";if(!secret||!t)return false;const a=crypto.createHash("sha256").update(t).digest();const b=crypto.createHash("sha256").update(secret).digest();return crypto.timingSafeEqual(a,b);};
export const randomKey=()=> "BAOAN-"+crypto.randomBytes(4).toString("hex").toUpperCase()+"-"+crypto.randomBytes(3).toString("hex").toUpperCase();
