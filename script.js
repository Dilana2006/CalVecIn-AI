async function generateQuestions(){


const topic =
document.getElementById("topic").value;


const difficulty =
document.getElementById("difficulty").value;


const number =
document.getElementById("number").value;



const webhookURL =
"YOUR_N8N_WEBHOOK_URL_HERE";



try{


document.getElementById("status").innerHTML =
"Generating CalVecIn report...";



const response = await fetch(webhookURL,{

method:"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

topic:topic,

difficulty:difficulty,

number:number

})


});




if(!response.ok){

throw new Error(
"Webhook error: " + response.status
);

}




// Receive DOCX binary file

const blob =
await response.blob();




// Create download

const url =
window.URL.createObjectURL(blob);



const link =
document.createElement("a");


link.href=url;


link.download =
"CalVecIn_Practice_Report.docx";



document.body.appendChild(link);


link.click();



link.remove();



window.URL.revokeObjectURL(url);




document.getElementById("status").innerHTML =
"✅ Word report generated successfully!";


}



catch(error){


console.error(error);


document.getElementById("status").innerHTML =
"❌ Error generating report.";


}



}