console.log('hello');
fetch('http://127.0.0.1:5500/test/aa.json')
.then((res)=>{
  console.log('nice');
  console.log(res.ok);
  
})