'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
const rules=fs.readFileSync('firestore.rules','utf8');
test('HTML inline JavaScript is syntactically valid',()=>{
 const blocks=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>s.trim());
 assert.equal(blocks.length,1);
 assert.doesNotThrow(()=>new vm.Script(blocks[0]));
});
test('six base responsibilities, combined view, dynamically created calendars',()=>{
 assert.match(html,/var MISSIONS=\{1:"Orienter/);
 assert.match(html,/Toutes les responsabilités · Vue générale/);
 assert.match(html,/function filteredPlan\(\)/);
 assert.match(html,/function filteredRequests\(\)/);
 assert.match(html,/id="addResponsibility"/);
 assert.match(html,/id="responsibilityName"/);
 assert.match(html,/collection\("responsibilities"\)\.add/);
 assert.match(html,/db\.collection\("responsibilities"\)\.onSnapshot/);
 assert.match(html,/mission:\$\("tkMission"\)\.value/);
 assert.match(html,/mission:\$\("rqMission"\)\.value/);
 assert.match(rules,/match \/responsibilities\/\{responsibilityId\}/);
 assert.match(rules,/allow read: if calendarId == 'v1'/);
});
test('public reading and signed-in requests without invitation whitelist',()=>{
 assert.match(rules,/match \/plan\/\{taskId\} \{[\s\S]*?allow read: if calendarId == 'v1';/);
 assert.match(rules,/match \/requests\/\{requestId\} \{[\s\S]*?allow create: if calendarId == 'v1' && jfoSignedIn\(\)/);
 assert.match(rules,/\['who','title','mission','why','needBy','hours','byId','at'\]/);
 assert.match(html,/canWrite=!!account;/);
 assert.doesNotMatch(html,/invitePanel|jfoInvitationPath|invitations\//);
 assert.doesNotMatch(rules,/jfoInvitationPath|jfoParticipant|match \/invitations/);
});
test('only owner may create responsibilities and approve or edit master schedule',()=>{
 assert.match(rules,/match \/responsibilities\/\{responsibilityId\} \{[\s\S]*?allow create: if calendarId == 'v1' && jfoChef\(\)/);
 assert.match(rules,/match \/plan\/\{taskId\} \{[\s\S]*?allow create, update, delete: if calendarId == 'v1' && jfoChef\(\)/);
 assert.match(rules,/match \/decisions\/\{requestId\} \{[\s\S]*?allow create, update, delete: if calendarId == 'v1' && jfoChef\(\)/);
 assert.match(html,/if\(!isChef\)return;\s*var name=\$\("responsibilityName"\)/);
 assert.doesNotMatch(html,/manzanzapele5@gmail\.com|paxjustineahon@gmail\.com/);
});
