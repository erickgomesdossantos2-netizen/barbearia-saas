'use strict';
const fs=require('node:fs'),path=require('node:path');
const file=process.argv[2]||path.join(__dirname,'..','data','barbearias.json');
if(!process.env.DATABASE_URL){console.error('DATABASE_URL não configurada. Nada foi migrado.');process.exit(2)}
let pg;try{pg=require('pg')}catch{console.error('Dependência pg ausente. Execute npm install.');process.exit(2)}
if(!fs.existsSync(file)){console.error(`Arquivo JSON não encontrado: ${file}`);process.exit(2)}
const data=JSON.parse(fs.readFileSync(file,'utf8')),pool=new pg.Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.PGSSL==='false'?false:{rejectUnauthorized:false}});
const tables=['shops','users','barbers','services','hours','blocks','clients','appointments'];
const countBefore=Object.fromEntries(tables.map(k=>[k,(data[k]||[]).length]));
const insert=async(c,sql,values)=>{await c.query(sql,values)};
(async()=>{const c=await pool.connect();try{await c.query('BEGIN');
 for(const s of data.shops||[])await insert(c,'INSERT INTO barbershops(id,slug,name,timezone,status,bot_enabled,created_at) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(id) DO NOTHING',[s.id,s.slug||`shop-${s.id.slice(0,8)}`,s.name,s.timezone||'America/Sao_Paulo',s.status||'active',s.bot_enabled!==false,s.created_at||new Date()]);
 for(const u of data.users||[])await insert(c,'INSERT INTO users(id,barbershop_id,name,email,password_hash,role,active,created_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT(id) DO NOTHING',[u.id,u.shop_id,u.name,u.email,u.password_hash,u.role||'owner',u.active!==false,u.created_at||new Date()]);
 for(const b of data.barbers||[])await insert(c,'INSERT INTO barbers(id,barbershop_id,name,phone,photo_url,specialties,active) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(id) DO NOTHING',[b.id,b.shop_id,b.name,b.phone||null,b.photo_url||null,b.specialties||'',b.active!==false]);
 for(const s of data.services||[])await insert(c,'INSERT INTO services(id,barbershop_id,name,description,price_cents,duration_min,active) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(id) DO NOTHING',[s.id,s.shop_id,s.name,s.description||'',s.price_cents||0,s.duration_min||40,s.active!==false]);
 for(const h of data.hours||[])await insert(c,'INSERT INTO business_hours(id,barbershop_id,weekday,opens,closes,closed) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(id) DO NOTHING',[h.id,h.shop_id,h.weekday,h.opens||null,h.closes||null,h.closed===true]);
 for(const x of data.clients||[])await insert(c,'INSERT INTO clients(id,barbershop_id,name,phone) VALUES($1,$2,$3,$4) ON CONFLICT(id) DO NOTHING',[x.id,x.shop_id,x.name,x.phone]);
 for(const x of data.blocks||[])await insert(c,'INSERT INTO blocks(id,barbershop_id,barber_id,starts_at,ends_at,reason) VALUES($1,$2,$3,$4,$5,$6) ON CONFLICT(id) DO NOTHING',[x.id,x.shop_id,x.barber_id||null,x.starts_at,x.ends_at,x.reason||'']);
 for(const x of data.appointments||[])await insert(c,'INSERT INTO appointments(id,barbershop_id,client_id,barber_id,service_id,starts_at,ends_at,status,created_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT(id) DO NOTHING',[x.id,x.shop_id,x.client_id,x.barber_id,x.service_id,x.starts_at,x.ends_at,x.status,x.created_at||new Date()]);
 await c.query('COMMIT');
 const after={};for(const [key,table] of [['shops','barbershops'],['users','users'],['barbers','barbers'],['services','services'],['hours','business_hours'],['blocks','blocks'],['clients','clients'],['appointments','appointments']])after[key]=Number((await c.query(`SELECT count(*)::int n FROM ${table}`)).rows[0].n);
 console.log(JSON.stringify({ok:true,source:file,before:countBefore,after},null,2));
}catch(e){await c.query('ROLLBACK');console.error(e.message);process.exitCode=1}finally{c.release();await pool.end()}})();
