'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const rules=fs.readFileSync('firestore.rules','utf8');
test('HTML loads without JavaScript syntax errors',()=>{
 const blocks=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>s.trim());
 assert.equal(blocks.length,1);
 assert.doesNotThrow(()=>new vm.Script(blocks[0]));
});
test('invitations are private, do not publish personal email, and are administered only by owner',()=>{
 assert.match(rules,/function jfoInvitationPath/);
 assert.match(rules,/function jfoParticipant/);
 assert.match(rules,/match \/invitations\/\{email\}/);
 assert.match(rules,/allow create, update: if calendarId == 'v1' && jfoChef\(\)/);
 assert.match(html,/id="inviteForm"/);
 assert.match(html,/id="invitePanel"/);
 assert.doesNotMatch(html,/manzanzapele5@gmail\.com/);
 assert.doesNotMatch(rules,/manzanzapele5@gmail\.com/);
});
test('calendar plan and decisions remain owner-only, participant may submit requests',()=>{
 assert.match(rules,/match \/plan\/\{taskId\} \{[\s\S]*?allow read: if calendarId == 'v1';[\s\S]*?allow create, update, delete: if calendarId == 'v1' && jfoChef\(\)/);
 assert.match(rules,/match \/requests\/\{requestId\} \{[\s\S]*?allow create: if calendarId == 'v1' && jfoParticipant\(\)/);
 assert.match(rules,/match \/decisions\/\{requestId\} \{[\s\S]*?allow create, update, delete: if calendarId == 'v1' && jfoChef\(\)/);
 assert.match(html,/canWrite=invite\.exists/);
 assert.match(html,/startPrivate\(\)/);
});
