const tile=document.getElementById('tile'), room=document.getElementById('room');
function showPreview(input,target){input.addEventListener('change',()=>{const f=input.files[0];if(!f)return;const url=URL.createObjectURL(f);document.getElementById(target).innerHTML=`<img src="${url}" alt="Selected photo">`;document.getElementById('status').textContent='Photos selected. Choose the area and generate a preview.';});}
showPreview(tile,'tilePreview');showPreview(room,'roomPreview');
document.getElementById('generate').addEventListener('click',()=>{
 const status=document.getElementById('status'),result=document.getElementById('result');
 if(!tile.files[0]||!room.files[0]){status.textContent='Please select both a tile photo and a room photo.';return;}
 status.textContent='Both photos are ready. AI service connection is required for the actual generated design.';
 result.textContent='Frontend ready — connect a secure AI image-generation backend to create the realistic tile installation preview.';
});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
