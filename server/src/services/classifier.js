const rules=[
 {category:'Payment Issues',department:'Payment Support',terms:['payment','charged','deducted','transaction','bank','pending order','billing']},
 {category:'Technical Issues',department:'Technical Support',terms:['error','bug','crash','not working','failed','technical','app']},
 {category:'Account Issues',department:'Account Support',terms:['login','log in','password','account','sign in','authentication']},
 {category:'Delivery Issues',department:'Delivery Support',terms:['delivery','shipping','shipment','tracking','late','courier']},
 {category:'Product Issues',department:'Product Support',terms:['product','damaged','defective','broken','quality']},
 {category:'Refund Requests',department:'Refund Support',terms:['refund','return','reimburse','money back']}
];
export function classifyTicket(text='') {const value=text.toLowerCase();let best={score:0,category:'General Enquiries',department:'General Support',keywords:[]};for(const rule of rules){const hits=rule.terms.filter(t=>value.includes(t));if(hits.length>best.score)best={score:hits.length,category:rule.category,department:rule.department,keywords:hits}}let priority='Medium';if(/fraud|security breach|account hacked|urgent|cannot access|money deducted|charged twice/.test(value))priority='High';if(/data breach|safety emergency|critical outage/.test(value))priority='Critical';if(best.score===0&&value.length<50)priority='Low';return {category:best.category,priority,department:best.department,keywords:best.keywords,method:'rule-based'};}
