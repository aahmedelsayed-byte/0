/* Student Course Registration System - front end (static, mock data) */
var DAYS=['Sun','Mon','Tue','Wed','Thu'];
var SEED={
 students:[
  {id:'20230417',name:'Omar Hassan Mahmoud',email:'omar.hassan@student.uni.edu.eg',pass:'1234',program:'Information Technology',level:3,gpa:3.12,regs:['IT221','CS201','IS220','CS320']},
  {id:'20230288',name:'Nour El-Din Abdelrahman',email:'nour.abdelrahman@student.uni.edu.eg',pass:'1234',program:'Computer Science',level:3,gpa:3.46,regs:['CS301','CS201','MA201']},
  {id:'20230551',name:'Mariam Sherif Fathy',email:'mariam.sherif@student.uni.edu.eg',pass:'1234',program:'Information Systems',level:3,gpa:3.71,regs:['IS220','CS301','CS310']},
  {id:'20220934',name:'Youssef Tamer Gaber',email:'youssef.tamer@student.uni.edu.eg',pass:'1234',program:'Computer Science',level:4,gpa:2.88,regs:['CS310','CS330']},
  {id:'20230102',name:'Salma Ashraf Moustafa',email:'salma.ashraf@student.uni.edu.eg',pass:'1234',program:'Information Technology',level:3,gpa:3.29,regs:['IT221','CE210']},
  {id:'20230676',name:'Karim Mohamed Saad',email:'karim.saad@student.uni.edu.eg',pass:'1234',program:'Information Technology',level:2,gpa:2.54,regs:['EN102','MA201']}
 ],
 admins:[{id:'A-014',name:'Dr. Samir Wahba',email:'registrar@uni.edu.eg',pass:'admin'}],
 courses:[
  {code:'IT221',name:'Data Communication',section:'A',instructor:'Dr. Hesham Fawzy',credits:3,days:['Sun','Tue'],start:'09:00',end:'10:30',room:'Hall B2',capacity:60,enrolled:54,prereq:'CS101',desc:'Signals, transmission media, protocol architectures and the TCP/IP model. Covers Nyquist and Shannon capacity, multiplexing and basic error detection.'},
  {code:'CS301',name:'Database Systems',section:'1',instructor:'Dr. Mona El-Sherbiny',credits:3,days:['Sun','Tue'],start:'10:45',end:'12:15',room:'Lab 3',capacity:40,enrolled:40,prereq:'CS201',desc:'Relational model, SQL, normalization, transactions and indexing. Weekly lab sessions on a PostgreSQL server.'},
  {code:'CS201',name:'Data Structures',section:'B',instructor:'Dr. Tarek Abdelaziz',credits:3,days:['Mon','Wed'],start:'09:00',end:'10:30',room:'Hall A1',capacity:50,enrolled:47,prereq:'CS101',desc:'Arrays, linked lists, stacks, queues, trees, hash tables and graphs in C, with complexity analysis.'},
  {code:'IS220',name:'System Analysis and Design',section:'2',instructor:'Dr. Rania Khalil',credits:3,days:['Mon','Wed'],start:'12:30',end:'14:00',room:'Hall C4',capacity:45,enrolled:38,prereq:'None',desc:'Requirements gathering, UML and data flow diagrams, and the structure of a software analysis document.'},
  {code:'CE210',name:'Logic Design',section:'A',instructor:'Dr. Khaled Samir',credits:3,days:['Tue','Thu'],start:'09:00',end:'10:30',room:'Lab 1',capacity:35,enrolled:31,prereq:'None',desc:'Boolean algebra, combinational and sequential circuits, flip-flops, counters and simulation in Logisim.'},
  {code:'MA201',name:'Discrete Mathematics',section:'C',instructor:'Dr. Nadia Gaber',credits:3,days:['Mon','Wed'],start:'10:45',end:'12:15',room:'Hall A3',capacity:60,enrolled:41,prereq:'None',desc:'Logic, sets, relations, counting, recurrences and an introduction to graph theory.'},
  {code:'CS310',name:'Operating Systems',section:'1',instructor:'Dr. Ayman Zaki',credits:3,days:['Sun','Wed'],start:'12:30',end:'14:00',room:'Hall B1',capacity:50,enrolled:33,prereq:'CS201',desc:'Processes, threads, scheduling, memory management, file systems and synchronization.'},
  {code:'EN102',name:'Technical Writing',section:'D',instructor:'Ms. Salma Barakat',credits:2,days:['Tue'],start:'14:00',end:'16:00',room:'Room 214',capacity:40,enrolled:22,prereq:'None',desc:'Writing reports, documentation and project proposals. Graded on a portfolio of three documents.'},
  {code:'CS320',name:'Web Programming',section:'1',instructor:'Dr. Yasmine Fouad',credits:3,days:['Tue','Thu'],start:'10:45',end:'12:15',room:'Lab 2',capacity:30,enrolled:29,prereq:'CS201',desc:'HTML, CSS and JavaScript, HTTP, server-side basics and a team project built over the semester.'},
  {code:'PH101',name:'Physics II',section:'A',instructor:'Dr. Mahmoud Ragab',credits:3,days:['Mon','Wed'],start:'14:30',end:'16:00',room:'Hall A2',capacity:80,enrolled:66,prereq:'None',desc:'Electricity, magnetism, circuits and waves with problem sessions.'},
  {code:'IT250',name:'Computer Networks Lab',section:'L2',instructor:'Eng. Ahmed Nabil',credits:1,days:['Thu'],start:'13:00',end:'15:00',room:'Lab 4',capacity:25,enrolled:25,prereq:'IT221',desc:'Hands-on routing, switching and packet analysis using Cisco Packet Tracer and Wireshark.'},
  {code:'CS330',name:'Software Engineering',section:'2',instructor:'Dr. Hoda Mansour',credits:3,days:['Mon','Wed'],start:'16:15',end:'17:45',room:'Hall C1',capacity:45,enrolled:14,prereq:'IS220',desc:'Process models, testing, version control, code review and a small team delivery.'}
 ]
};
var MAXCR=18,KEY='scrs.v1',mem=null;
function load(){try{var r=localStorage.getItem(KEY);if(r)return JSON.parse(r)}catch(e){}return mem||JSON.parse(JSON.stringify(SEED))}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){mem=S}}
var S=load();
function sess(){try{return JSON.parse(sessionStorage.getItem('scrs.s')||'null')}catch(e){return window.__s||null}}
function setSess(v){try{sessionStorage.setItem('scrs.s',JSON.stringify(v))}catch(e){window.__s=v}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(s,r){return(r||document).querySelector(s)}
function course(c){return S.courses.filter(function(x){return x.code===c})[0]}
function me(){var s=sess();return s&&s.role==='student'?S.students.filter(function(x){return x.id===s.id})[0]:null}
function mins(t){var p=t.split(':');return +p[0]*60+ +p[1]}
function fmt(t){var h=+t.split(':')[0],m=t.split(':')[1];return(h>12?h-12:h)+':'+m+(h>=12?' PM':' AM')}
function when(c){return c.days.join(' / ')+', '+fmt(c.start)+' - '+fmt(c.end)}
function left(c){return c.capacity-c.enrolled}
function seatTag(c){var l=left(c);return l<=0?'<span class="tag bad">Full</span>':l<=5?'<span class="tag warn">'+l+' seat'+(l>1?'s':'')+' left</span>':'<span class="tag ok">Open</span>'}
function bar(c){var p=Math.min(100,Math.round(c.enrolled/c.capacity*100));return'<div class="bar '+(p>=100?'full':p>=90?'near':'')+'"><i style="width:'+p+'%"></i></div>'}
function credits(st){return st.regs.reduce(function(a,c){var x=course(c);return a+(x?x.credits:0)},0)}
function clash(st,c){for(var i=0;i<st.regs.length;i++){var o=course(st.regs[i]);if(!o||o.code===c.code)continue;for(var d=0;d<c.days.length;d++)if(o.days.indexOf(c.days[d])>-1&&mins(c.start)<mins(o.end)&&mins(o.start)<mins(c.end))return o}return null}
/* registration rules: returns {ok,msg,type} */
function register(code){var st=me(),c=course(code);
 if(st.regs.indexOf(code)>-1)return{ok:false,type:'warn',msg:'You are already registered in '+code+'.'};
 if(left(c)<=0)return{ok:false,type:'bad',msg:'Registration rejected. '+c.code+' section '+c.section+' is full ('+c.enrolled+' of '+c.capacity+' seats taken). Choose another section or check again later.'};
 var k=clash(st,c);if(k)return{ok:false,type:'bad',msg:'Registration rejected. '+c.code+' overlaps with '+k.code+' ('+when(k)+').'};
 if(credits(st)+c.credits>MAXCR)return{ok:false,type:'bad',msg:'Registration rejected. This would bring you to '+(credits(st)+c.credits)+' credit hours. The limit is '+MAXCR+'.'};
 c.enrolled++;st.regs.push(code);save();return{ok:true,type:'ok',msg:'Registered in '+c.code+' - '+c.name+'. Seats remaining: '+left(c)+'.'}}
function drop(code){var st=me(),c=course(code);st.regs=st.regs.filter(function(x){return x!==code});if(c&&c.enrolled>0)c.enrolled--;save();return{ok:true,type:'ok',msg:'Dropped '+code+'.'}}
function toast(m){var t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},2600)}
function qs(k){var m=location.search.match(new RegExp('[?&]'+k+'=([^&]*)'));return m?decodeURIComponent(m[1]):null}
/* shell */
function shell(active,role){var s=sess();
 if(!s||s.role!==role){location.replace('index.html');return false}
 var user=role==='student'?me():S.admins[0];
 var nav=role==='student'?[['dashboard.html','Dashboard','dash'],['courses.html','Courses','courses'],['schedule.html','My Schedule','sched'],['profile.html','My Profile','prof']]:[['admin.html','Administration','admin']];
 var h='<div class="topbar"><div class="in"><a class="brand" href="'+(role==='student'?'dashboard.html':'admin.html')+'">Course Registration<span>Fall 2026</span></a><nav class="nav">'+nav.map(function(n){return'<a href="'+n[0]+'" class="'+(n[2]===active?'on':'')+'">'+n[1]+'</a>'}).join('')+'</nav><div class="who"><span class="nm">'+esc(user.name)+'</span><button type="button" id="out">Sign out</button></div></div></div>';
 document.body.insertAdjacentHTML('afterbegin',h);
 $('#out').onclick=function(){setSess(null);location.href='index.html'};return true}
function timetable(list){var H0=8,H1=18,PX=48,out='<div class="tt"><div class="dh"></div>';
 DAYS.forEach(function(d){out+='<div class="dh">'+d+'</div>'});
 var rows='';for(var h=H0;h<H1;h++)rows+='<div style="height:'+PX+'px" class="hr">'+(h>12?h-12:h)+(h>=12?' PM':' AM')+'</div>';
 out+='<div>'+rows+'</div>';
 DAYS.forEach(function(d){var ev='';list.forEach(function(c,i){if(c.days.indexOf(d)<0)return;var top=(mins(c.start)-H0*60)/60*PX,hh=(mins(c.end)-mins(c.start))/60*PX-2;
  ev+='<div class="ev c'+(i%4)+'" style="top:'+top+'px;height:'+hh+'px"><b>'+c.code+'</b>'+fmt(c.start).replace(' ','')+' &middot; '+esc(c.room)+'</div>'});
  out+='<div class="col" style="height:'+(H1-H0)*PX+'px;background:repeating-linear-gradient(transparent 0 '+(PX-1)+'px,#eeece6 '+(PX-1)+'px '+PX+'px)">'+ev+'</div>'});
 return out+'</div>'}
