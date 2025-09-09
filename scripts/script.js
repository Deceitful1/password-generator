const main = document.querySelector("main");
const form = document.querySelector("#register-form");
const submit = document.querySelector("#submit-btn");
const moreInfo = document.querySelector("#more-info");
const h4 = document.querySelector("#insert-before")
const form2 = document.querySelector("form");
const confirmPassword = document.querySelector("#confirm-password")


moreInfo.addEventListener(("click"), () => {
    if(form2.querySelector("#password-box"))
        {
            form2.removeChild(document.querySelector("#password-box"))
        }
    if(form2.querySelector("#password-generator-box"))
    {
        form2.removeChild(document.querySelector("#password-generator-box"))
    }
    

main.style.cssText = "height:100%;";

const passwordParametersBox = document.createElement("div");
passwordParametersBox.id = "password-generator-box"
const section1 = document.createElement("section");

const p1 = document.createElement("p")
p1.textContent = "Quantidade de caracteres:"

const subDiv = document.createElement("div");

const input = document.createElement("input")   
input.setAttribute("type","text")
input.style.cssText = "border-bottom: 1px solid lightgray; width:10%; margin-left:0.7rem; font-size:0.6rem;"
input.id = "length"
subDiv.appendChild(input);

section1.appendChild(p1)
section1.appendChild(subDiv)
section1.style.cssText = "border-bottom:1px solid lightgray;"
passwordParametersBox.appendChild(section1)

//section 2

const section2 = document.createElement("section");

const p2 = document.createElement("p")
p2.textContent = "Letras:"

const subDiv2 = document.createElement("div");

const input2 = document.createElement("input")
input2.setAttribute("type","checkbox")
input2.style.cssText = "border:none; background-color:#eeeeee;"
input2.id = "letters-input";
subDiv2.appendChild(input2);

section2.appendChild(p2)
section2.appendChild(subDiv2)

passwordParametersBox.appendChild(section2)

// seção 3
const section3 = document.createElement("section");

const p3 = document.createElement("p")
p3.textContent = "Números:"

const subDiv3 = document.createElement("div");

const input3 = document.createElement("input")
input3.setAttribute("type","checkbox")
input3.id = "numbers-input"
subDiv3.appendChild(input3);


section3.appendChild(p3)
section3.appendChild(subDiv3)
passwordParametersBox.appendChild(section3)


//seção 4
const section4 = document.createElement("section");

const p4 = document.createElement("p")
p4.textContent = "Símbolos:"

const subDiv4 = document.createElement("div");

const input4 = document.createElement("input")
input4.setAttribute("type","checkbox")
input4.id = "symbols-input"
subDiv4.appendChild(input4);

section4.appendChild(p4)
section4.appendChild(subDiv4)
passwordParametersBox.appendChild(section4);    


const submit = document.createElement("button")
submit.textContent = "Gerar Senha"
submit.id = "generate-password-btn"
   passwordParametersBox.appendChild(submit);


form2.insertBefore(passwordParametersBox,confirmPassword)






    const div = document.createElement("div");
    div.id = "password-box";

    const span = document.createElement("span");
    span.textContent = "Aqui está a sua senha:"
    const password = document.createElement("p");
   
    password.classList.add("strong")

    div.appendChild(span)
    div.appendChild(password)
    console.log(h4.parentNode);
    console.log(form2);
    
    console.log(confirmPassword.parentNode);
    
    


   form2.insertBefore(div,confirmPassword)

submit.addEventListener(("click"), (e) => {
e.preventDefault();
if(input.value === 0)
{
    return;
}
if(isNaN(input.value))
{
    alert("valor inválido!")
    throw new Error("valor inválido");
}
password.textContent = `${customPasswordGenerator(Number.parseInt(input.value))}`;  
})

})

//funções
function getLetterLowerCase()
{
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}

function getLetterUpperCase()
{
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}
function getSymbol()
{
    const symbols = "(){}[];:<>-_+#$%&*@!,.";
    return symbols[Math.floor(Math.random() * symbols.length)];
}
console.log(getSymbol());


function customPasswordGenerator(times)
{
    let num;
    let password = "";
    let options = [];
    console.log(options);

    if(document.querySelector("#letters-input").checked)
        {
            console.log("l");
            
         options.push(1)
         options.push(0)  
        };
        if(document.querySelector("#numbers-input").checked)
        {
 options.push(3);
        }
        if(document.querySelector("#symbols-input").checked)
        {
options.push(2)
        }

    


for(let i = 0; i < times; i++)
{
console.log(options);


num = options[Math.floor(Math.random() * options.length)]
console.log(num);


switch(num)
{
    
    case 0:
    password += getLetterLowerCase();
    console.log(num);
    
    break;
    case 1:
    password += getLetterUpperCase();
    console.log(num);
    
    break;
    case 2:
    password += getSymbol();
    console.log(num);
    break;
    case 3:
    password += Math.floor(Math.random(0,10))
    break;
}

}
return password.trim();
}




