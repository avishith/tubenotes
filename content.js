chrome.runtime.onMessage.addListener((message,sender,reply)=>{
 const video=document.querySelector('video');
 const id=new URL(location.href).searchParams.get('v');
 if(message.type==='context'){reply(id&&video?{id,title:document.title.replace(/ - YouTube$/,''),time:Math.floor(video.currentTime)}:null);}
 if(message.type==='seek'){if(video&&id===message.id&&Number.isFinite(message.time)){video.currentTime=message.time;reply(true);}else reply(false);}
});