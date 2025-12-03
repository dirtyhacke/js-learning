
const name = 'Swaraj'
const age = 20
const isStudent = true;
document.getElementById('p1').textContent=`Your Name is :  ${name}`;
document.getElementById('p2').textContent=`Your age is : ${age}`;
document.getElementById('p3').textContent=`Is Student : ${isStudent}`
// arithmetic operation
let a = 10;
let b = 18;
const add = a+b;
const div = a/b;
const mul = a*b;
const sub = a-b;
const mod = a%b;
const dob = a**b;
document.getElementById('ADD').textContent=`addition : ${a} + ${b} = ${add}`
document.getElementById('DIV').textContent=`division : ${a} + ${b} = ${div}`
document.getElementById('MUL').textContent=`multiplication : ${a} + ${b} = ${mul}`
document.getElementById('SUB').textContent=`substraction : ${a} + ${b} = ${sub}`
document.getElementById('MOD').textContent=`modules : ${a} + ${b} = ${mod}`
document.getElementById('DOB').textContent=` dobule : ${a} + ${b} = ${dob}`
// type conversion
document.getElementById('number').onclick = ()=>{
   let user_data = document.getElementById('user_data').value;
   let coverted_to_number = Number(user_data);
   const data_type = typeof coverted_to_number;
   document.getElementById('data').textContent=`your data : (${user_data}) converted data :${coverted_to_number} Data type after convertion-> ${data_type}`
}
document.getElementById('string').onclick = ()=>{
   let user_data = document.getElementById('user_data').value;
   let coverted_to_string = String(user_data);
   const data_type = typeof coverted_to_string;
   document.getElementById('data').textContent=`your data : (${user_data}) converted data : "${coverted_to_string}" Data type after convertion-> ${data_type}`
}
document.getElementById('boolean').onclick = ()=>{
    
   let user_data = document.getElementById('user_data').value;
   let coverted_to_boolean = Boolean(user_data);
   const data_type = typeof coverted_to_boolean;
   
   document.getElementById('data').textContent=`your data : (${user_data}) converted data : -- ${coverted_to_boolean} -- Data type after convertion-> ${data_type}`
}
document.getElementById('clear').onclick = ()=>{
    
   document.getElementById('user_data').value="";
   document.getElementById('data').textContent="";
   
}
//const value
document.getElementById('change').onclick= ()=>{
  try {
    const pi=3.14;
    p2=document.getElementById('pi').value;
    p2=="" ? document.getElementById('error').textContent="enter any data" : pi=document.getElementById('pi').value;
  } catch (error) {
    document.getElementById('error').textContent=error
  }
}
// mini project 
document.getElementById('in').onclick=()=>{
     let datas =  document.getElementById('counts').innerText;
     datas=Number(datas)
     datas ++;
    document.getElementById('counts').innerText=datas;
}
document.getElementById('de').onclick=()=>{
     let datas =  document.getElementById('counts').innerText;
     datas=Number(datas)
     datas --;
     document.getElementById('counts').innerText=datas;
     let new_val =  document.getElementById('counts').innerText;
     new_val.includes('-')?document.getElementById('counts').innerText="0" : document.getElementById('counts').innerText=datas;
}
document.getElementById('clr').onclick=()=>{
     let datas =  document.getElementById('counts').innerText;
     datas=Number(datas)
     datas ++;
    document.getElementById('counts').innerText="0";
}

document.getElementById('input').onclick=()=>{
    let username = document.getElementById("username").value;
    username==""?document.getElementById('indication').textContent="plese enter a username":document.getElementById('indication').textContent="username entered successfully"
}
document.getElementById('window').onclick=()=>{
      let username = window.prompt("please enter your username")
    username==""?document.getElementById('indication').textContent="plese enter a username":document.getElementById('indication').textContent="username entered successfully"
}
