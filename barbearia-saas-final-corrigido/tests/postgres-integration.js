'use strict';
if(!process.env.DATABASE_URL){console.log('SKIP PostgreSQL: DATABASE_URL não configurada; nenhuma aprovação foi registrada.');process.exit(0)}
const {Pool}=require('pg'),assert=require('node:assert/strict');
(async()=>{const p=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.PGSSL==='false'?false:{rejectUnauthorized:false}});try{const r=await p.query('SELECT 1 AS ok');assert.equal(r.rows[0].ok,1);console.log('PostgreSQL disponível: conexão básica aprovada. Execute server-postgres.js para a suíte HTTP completa.')}catch(e){console.error('PostgreSQL indisponível:',e.message);process.exitCode=1}finally{await p.end()}})();
