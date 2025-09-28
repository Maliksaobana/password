const includesSmallAlphabets = document.getElementById("small");
const includesSymbol = document.getElementById("symbols");
const includesNumbers = document.getElementById("realnumbers");
const includesCapitalAlphabets = document.getElementById("capital");
const inputPassword = document.getElementById("password");
const smallAlphabets = 'abcdefghijklmnopqrstuvwxyz';
const bigAlphabets = smallAlphabets.toUpperCase();
const specialSymbols = "+*/|#@$%!\[]{}<>~_";
const specialNumbers = '1234567890';
let remark = document.querySelector("#remark");


function forLength(){
    let checking = inputPassword.value.split('')
    if(checking.length >= 12 && includesSmallAlphabets.checked && includesCapitalAlphabets.checked && includesNumbers.checked && includesSymbol.checked){
        remark.textContent = "very stong and safe password"
    }else if(checking.length >=12 && includesSmallAlphabets.checked && includesCapitalAlphabets.checked && includesNumbers.checked){
        remark.textContent = "very strong password";
    }else if(checking.length >=12 && includesSmallAlphabets.checked && includesCapitalAlphabets.checked && includesSymbol.checked){
        remark.textContent = "very strong password";
    }else if(checking.length >=12 && includesNumbers.checked && includesCapitalAlphabets.checked && includesSymbol.checked){
        remark.textContent = "very strong password";
    }else if(checking.length >=12 && includesSmallAlphabets.checked && includesNumbers.checked && includesSymbol.checked){
        remark.textContent = "very strong password";
    }else if(checking.length >= 9){
        remark.textContent = "stong password"
    }else if(checking.length ===8 && includesSmallAlphabets.checked && includesCapitalAlphabets.checked && includesNumbers.checked){
        remark.textContent = "safe password";
    }else if(checking.length ===8 && includesSmallAlphabets.checked && includesCapitalAlphabets.checked && includesSymbol.checked){
        remark.textContent = "safe password";
    }else if(checking.length ===8 && includesNumbers.checked && includesCapitalAlphabets.checked && includesSymbol.checked){
        remark.textContent = "safe password";
    }else if(checking.length ===8 && includesSmallAlphabets.checked && includesNumbers.checked && includesSymbol.checked){
        remark.textContent = "safe password";
    }
    if(checking.length < 8){
        remark.textContent = "weak password"
    }

    if(remark.textContent === "weak password"){
        remark.style.color = "red"
    }else if(remark.textContent === "safe password"){
        remark.style.color = "blue"
    }else if(remark.textContent === "very strong password" || remark.textContent === "strong password"|| remark.textContent === "very stong and safe password"){
        remark.style.color = "green"
    }else{
        remark.style.color = "black"
    }
}


function attributeOut(){
    let checking = inputPassword.value.split('')
    checking.find(item =>{
        if(!smallAlphabets.includes(item)){
            includesSmallAlphabets.removeAttribute("checked")
        }
        if(!bigAlphabets.includes(item)){
            includesCapitalAlphabets.removeAttribute("checked")
        }
        if(!specialSymbols.includes(item)){
            includesSymbol.removeAttribute("checked")
        }
        if(!specialNumbers.includes(item)){
            includesNumbers.removeAttribute("checked")
        }
    })
}


function checkStrength(){
    let checking = inputPassword.value.split('')
    checking.find(item =>{
        if(smallAlphabets.includes(item)){
            includesSmallAlphabets.setAttribute("checked",'')
            forLength()
        }
        if(bigAlphabets.includes(item)){
            includesCapitalAlphabets.setAttribute("checked",'')
            forLength()
        }
        if(specialSymbols.includes(item)){
            includesSymbol.setAttribute("checked",'')
            forLength()
        }
        if(specialNumbers.includes(item)){
            includesNumbers.setAttribute("checked",'')
            forLength()
        }
    })
}

function commentStrength(){
    if(inputPassword.value !== ''){
        try{
            if(inputPassword.value.length > 3){
                try{
                    checkStrength()

                    if(includesSmallAlphabets.checked && includesCapitalAlphabets.checked && includesNumbers.checked && includesSymbol.checked){
                        document.querySelector(".display").style.display = "block";
                    }else if(includesSmallAlphabets.checked && includesCapitalAlphabets.checked && includesNumbers.checked){
                        document.querySelector(".display").style.display = "block";
                        // remark.textContent = "strong password";
                    }else if(includesSmallAlphabets.checked && includesCapitalAlphabets.checked && includesSymbol.checked){
                        document.querySelector(".display").style.display = "block";
                        // remark.textContent = "strong password";
                    }else if(includesNumbers.checked && includesCapitalAlphabets.checked && includesSymbol.checked){
                        document.querySelector(".display").style.display = "block";
                        // remark.textContent = "strong password";
                    }else if(includesSmallAlphabets.checked && includesNumbers.checked && includesSymbol.checked){
                        document.querySelector(".display").style.display = "block";
                        // remark.textContent = "strong password";
                    }else if(includesCapitalAlphabets.checked){
                        document.querySelector(".display").style.display = "block";
                        // remark.textContent = "weak password";
                        if(includesSmallAlphabets.checked){
                            document.querySelector(".display").style.display = "block";
                            // remark.textContent = "weak password"
                        }
                        if(includesNumbers.checked){
                            document.querySelector(".display").style.display = "block";
                            // remark.textContent = "medium password"
                        }
                        if(includesSymbol.checked){
                            document.querySelector(".display").style.display = "block";
                            // remark.textContent = "medium password"
                        }
                    }else if(includesNumbers.checked){
                        document.querySelector(".display").style.display = "block";
                        // remark.textContent = "weak password";
                        if(includesSmallAlphabets.checked){
                            document.querySelector(".display").style.display = "block";
                            // remark.textContent = "medium password"
                        }
                        if(includesSymbol.checked){
                            document.querySelector(".display").style.display = "block";
                            // remark.textContent = "medium password"
                        }
                    }else if(includesSmallAlphabets.checked){
                        document.querySelector(".display").style.display = "block";
                        // remark.textContent = "weak password";
                        if(includesSymbol.checked){
                            document.querySelector(".display").style.display = "block";
                            // remark.textContent = "medium password"
                        }
                    }else if(includesSymbol.checked){
                        document.querySelector(".display").style.display = "block";
                        // remark.textContent = "weak password";
                    }

                }catch(err){
                    console.log(err.message)
                }
            }else{
                document.querySelector(".display").style.display = "block";
                remark.textContent = "password must be greater than 3"
            }

        }catch(err){
            console.log(err.name)
        }
    }
    
}

/* restore everything to its initial state if checked ================= */

function resetState(){
    if(includesSmallAlphabets.hasAttribute("checked")){
        inputPassword.value = "";
        remark.textContent = null
        includesSmallAlphabets.removeAttribute("checked")
    }
    if(includesCapitalAlphabets.hasAttribute("checked")){
        inputPassword.value = "";
        remark.textContent = null
        includesCapitalAlphabets.removeAttribute("checked")
    }
    if(includesNumbers.hasAttribute("checked")){
        inputPassword.value = "";
        remark.textContent = null
        includesNumbers.removeAttribute("checked")
    }
    if(includesSymbol.hasAttribute("checked")){
        inputPassword.value = "";
        remark.textContent = null
        includesSymbol.removeAttribute("checked")
    }
    document.querySelector(".display").style.display = "none";
}

/* added an eventlistner to the input to automatically call the resetstate function once the input field is empty =========================> */

inputPassword.addEventListener("keyup",commentStrength)

inputPassword.addEventListener("keydown",(e)=>{

    if(e.key === "Backspace"){
        attributeOut()
    }

    if(inputPassword.value.length === 1 && e.key === "Backspace"){
        resetState()
    }
})

