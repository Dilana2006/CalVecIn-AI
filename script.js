async function generateWorksheet(){


const grade =
document.getElementById("grade").value;



const topic =
document.getElementById("topic").value;



const difficulty =
document.querySelector(
'input[name="difficulty"]:checked'
).value;



const questionCount =
document.getElementById("questions").value;



const comments =
document.getElementById("comments").value;




const status =
document.getElementById("status");



status.innerHTML =
"✈️ Building your calculus package...";




const data = {


grade: grade,

topic: topic,

difficulty: difficulty,

questionCount: questionCount,

comments: comments


};




try{


const response = await fetch(

"YOUR_N8N_WEBHOOK_URL",

{


method:"POST",


headers:{

"Content-Type":"application/json"

},


body:JSON.stringify(data)


}

);




if(!response.ok){

throw new Error(
"Workflow failed"
);

}




const result =
await response.json();



status.innerHTML =
"✅ Your worksheet and answer key are ready!";



console.log(result);



}



catch(error){


console.error(error);



status.innerHTML =
"❌ Connection error. Please try again.";


}



}