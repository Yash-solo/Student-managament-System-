let student = []

let totalStu = () =>{
  document.querySelector("#totStu").innerHTML = "Total Students :- "+student.length;
}
totalStu();
//create 
//show
function analysis(){
  let fail = 0;
  let pass = 0;
  let total_marks = 0;
  student.forEach(stu=>{
    if(stu.result==='fail'){
      fail++;
      total_marks+= stu.marks;
    }else{
      pass++;
      total_marks += stu.marks;
    }
  })
  let result = document.querySelector('.result')
  document.querySelector('.passcount').innerHTML = "Pass students count:- "+pass;
  document.querySelector('.Failcount').innerHTML = "fail students count:- "+fail;
  document.querySelector('.avgMarks').innerHTML = "Average marks:- "+total_marks/student.length;
  if(fail<=pass){
    document.querySelector('.result').innerHTML = "Overall result:- Good";
  }else{
    document.querySelector('.result').innerHTML = "Overall result:- Bad";

  }
}
function displayStu(){
  let rows ="";
  student.forEach(goal=>{
    rows+= `
    <tr>
      <td>${goal.name}</td>
      <td>${goal.marks}</td>
      <td>${goal.result}</td>
    </tr>`
  })
  document.querySelector('.students').innerHTML = rows;

};
function createStu(){
  let studentname = document.querySelector('.getName').value;
  let stumarks = Number(document.querySelector('.getMarks').value);
  
  if(stumarks>500 ){
    student.push({id:student.length+1,name:studentname,marks:stumarks,result:"pass"})
  }else{
    student.push({id:student.length+1,name:studentname,marks:stumarks,result:"fail"})
  }

  totalStu();
  displayStu();
  analysis();
  
  
}
function delete_stu(){
  let stu_name = document.querySelector('.name_dlt').value
  student = student.filter(
    stu=> stu.name!==stu_name
  )
  totalStu();
  displayStu();
}

function toperFind(){
  let toper = document.querySelector('.toper_name')
  let highest = 0;
  student.forEach(stu=>{
    if(stu.marks>highest){
      toper.textContent = stu.name +" with "+ stu.marks + " Marks";
      highest = stu.marks;
    }
})
}

let SubmitBtn = document.querySelector('.submitBtn')
SubmitBtn.addEventListener('click',createStu);
document.querySelector('.name_dlt').addEventListener('keypress',(e)=>{
  if(e.key==='Enter'){
    delete_stu();
  }
})
document.querySelector('.toper_find').addEventListener('click', toperFind)