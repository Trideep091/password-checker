const passInp = document.getElementById("passInp");
const eyeBtn = document.querySelector(".fa-eye");
const scoreText = document.querySelector(".score");
const strText = document.querySelector(".strength-label");
const strengthIcon = document.querySelector(".security-icon");

// show hide pasword toggle
eyeBtn.addEventListener("click",()=>{
    if (passInp.type == "password") {
        passInp.type="text";
        eyeBtn.classList.remove("fa-eye");
        eyeBtn.classList.add("fa-eye-slash");
    }
    else{
         passInp.type="password";
        eyeBtn.classList.remove("fa-eye-slash");
        eyeBtn.classList.add("fa-eye");
    }
});

// strength score 
let metarSor=[
    {
        meterNum: "20",
        strText: "Very weak",
        clr: "#ef4444",
    },
    {
        meterNum: "40",
        strText: "Weak",
        clr: "#f97316",
    },
    {
         meterNum: "60",
        strText: "Fair",
        clr: "#eab308",
    },
    {
         meterNum: "80",
        strText: "Good",
        clr: "#84cc16"
    },
    {
        meterNum: "100",
        strText: "Strong",
        clr: "#22c55e"
    }
];

let aToz,AtoZ, num, sym, max;


passInp.addEventListener("input",()=>{
    let inpValue = passInp.value;

    //lowercase check
    if(/[a-z]/.test(inpValue)){
            document.querySelector(".criterion-lowercase i").classList.add("ok");
            document.querySelector(".criterion-lowercase p").classList.add("ok");
            aToz=true;
    }
    else{
         document.querySelector(".criterion-lowercase i").classList.remove("ok");
        document.querySelector(".criterion-lowercase p").classList.remove("ok");
        aToz=false;
    }

    //Uppercase check
    if(/[A-Z]/.test(inpValue)){
            document.querySelector(".criterion-uppercase i").classList.add("ok");
            document.querySelector(".criterion-uppercase p").classList.add("ok");
            AtoZ=true;
    }
    else{
         document.querySelector(".criterion-uppercase i").classList.remove("ok");
        document.querySelector(".criterion-uppercase p").classList.remove("ok");
        AtoZ=false;
    }

    //Number check
    if(/[0-9]/.test(inpValue)){
            document.querySelector(".criterion-number i").classList.add("ok");
            document.querySelector(".criterion-number p").classList.add("ok");
            num=true;
    }
    else{
         document.querySelector(".criterion-number i").classList.remove("ok");
        document.querySelector(".criterion-number p").classList.remove("ok");
        num=false;
    }

    if(inpValue.length>=12){
            document.querySelector(".criterion-length i").classList.add("ok");
            document.querySelector(".criterion-length p").classList.add("ok");
            max=true;
    }
    else{
         document.querySelector(".criterion-length i").classList.remove("ok");
        document.querySelector(".criterion-length p").classList.remove("ok");
        max=false;
    }

    if(/[!@#$%&.]/.test(inpValue)){
            document.querySelector(".criterion-symbol i").classList.add("ok");
            document.querySelector(".criterion-symbol p").classList.add("ok");
            sym=true;
    }
    else{
         document.querySelector(".criterion-symbol i").classList.remove("ok");
        document.querySelector(".criterion-symbol p").classList.remove("ok");
        sym=false;
    }


        let total=0;
        if(aToz) total ++;
        if(AtoZ) total ++;
        if(num) total ++;
        if(sym) total ++;
        if(max) total ++;

        let score = total*20;

        //update strength
        let index = Math.max(0,Math.ceil(score/20)-1);

        let current = metarSor[index];
        document.querySelector(".strength-meter-fill").style.width = score + "%";
        document.querySelector(".strength-meter-fill").style.backgroundColor = current.clr;
        scoreText.style.color = current.clr;
        strengthIcon.style.boxShadow = "0 0 0 2px " + current.clr + ", 0 0px 10px " + current.clr;
        passInp.style.borderColor = current.clr;
        passInp.style.boxShadow = "0 0 0 1px " + current.clr;


        //update text
        scoreText.innerHTML = score+ "%";
        strText.innerHTML=current.strText;
})

