import {json,read,auth,store,randomKey} from "./_utils.mjs";
export default async req=>{if(req.method!=="POST")return json({error:"Method not allowed"},405);if(!auth(req))return json({error:"Không có quyền quản trị"},401);const b=await read(req),s=store();let keys=await s.get("keys",{type:"json"})||[];
if(b.action==="list")return json({keys});
if(b.action==="create"){const days=Number(b.days);if(![0,1,7,30].includes(days))return json({error:"Thời hạn không hợp lệ"},400);const key={code:randomKey(),exp:days?Date.now()+days*86400000:0,revoked:false};keys.push(key);await s.setJSON("keys",keys);return json({key:key.code,exp:key.exp});}
if(b.action==="revoke"){const k=keys.find(x=>x.code===b.code);if(!k)return json({error:"Không tìm thấy key"},404);k.revoked=true;await s.setJSON("keys",keys);return json({ok:true});}
return json({error:"Action không hợp lệ"},400)};
