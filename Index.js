 let fillupElm = document.querySelectorAll(".fillup");
    let clickElm = document.querySelector(".btn");
    let entryElm = document.querySelector(".entry");
    let errors = document.querySelectorAll(".error");

    let fname = document.getElementById("fname");
    let lname = document.getElementById("lname");
    let email = document.getElementById("email");
    let contact = document.getElementById("contact");
    let address = document.getElementById("address");
    let adhar = document.getElementById("adhar");

    let labels = [
        "First Name",
        "Last Name",
        "Email",
        "Contact No",
        "Address",
        "Aadhar No"
    ];

    /* INPUT RESTRICTIONS */
    fname.addEventListener("input", () => {
        fname.value = fname.value.replace(/[^a-zA-Z ]/g, "");
    });

    lname.addEventListener("input", () => {
        lname.value = lname.value.replace(/[^a-zA-Z ]/g, "");
    });

    contact.addEventListener("input", () => {
        contact.value = contact.value.replace(/[^0-9]/g, "");
    });

    adhar.addEventListener("input", () => {
        adhar.value = adhar.value.replace(/[^0-9]/g, "");
    });

    /* ERROR FUNCTIONS */
    function showError(input, msg, index){
        errors[index].innerText = msg;
        input.classList.add("invalid");
    }

    function clearError(input, index){
        errors[index].innerText = "";
        input.classList.remove("invalid");
    }

    /* VALIDATION */
    function validateForm(){
        let valid = true;
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        // First Name
        if(fname.value.trim() === ""){
            showError(fname, "First name is required", 0);
            valid = false;
        } else {
            clearError(fname, 0);
        }

        // Last Name
        if(lname.value.trim() === ""){
            showError(lname, "Last name is required", 1);
            valid = false;
        } else {
            clearError(lname, 1);
        }

        // Email
        if(email.value.trim() === ""){
            showError(email, "Email is required", 2);
            valid = false;
        } 
        else if(!emailPattern.test(email.value)){
            showError(email, "Enter valid email (example@gmail.com)", 2);
            valid = false;
        } 
        else {
            clearError(email, 2);
        }

        // Contact
        if(contact.value.length !== 10){
            showError(contact, "Contact must be 10 digits", 3);
            valid = false;
        } else {
            clearError(contact, 3);
        }

        // Address
        if(address.value.trim() === ""){
            showError(address, "Address is required", 4);
            valid = false;
        } else {
            clearError(address, 4);
        }

        // Aadhar
        if(adhar.value.length !== 12){
            showError(adhar, "Aadhar must be 12 digits", 5);
            valid = false;
        } else {
            clearError(adhar, 5);
        }

        return valid;
    }

    

    let count = 0;
    let editCard = null;
function addInformation() {
    if (!validateForm()) return;

    // agar edit mode ON hai
    if (editCard) {
        fillupElm.forEach((input, index) => {
            editCard.querySelectorAll("p")[index].innerHTML =
                `<b>${labels[index]} :</b> ${input.value}`;
            input.value = "";
        });

        editCard = null;
        clickElm.innerText = "Save";
        return;
    }

    count++;

    let now = new Date();
    let dateTime = now.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    let entryCard = document.createElement("div");
    entryCard.className = "entry-item";

    let header = document.createElement("div");
    header.className = "entry-header";

    let heading = document.createElement("h4");
    heading.innerText = "Entry #" + count;

    let timeSpan = document.createElement("span");
    timeSpan.innerText = dateTime;

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.addEventListener("click", () => {
        let values = entryCard.querySelectorAll("p");
        values.forEach((p, i) => {
            fillupElm[i].value = p.innerText.split(": ")[1];
        });
        editCard = entryCard;
        clickElm.innerText = "Update";
        window.scrollTo(0, 0);
    });

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.addEventListener("click", () => entryCard.remove());

    header.append(heading, timeSpan, editBtn, delBtn);
    entryCard.appendChild(header);

    fillupElm.forEach((input, index) => {
        let p = document.createElement("p");
        p.innerHTML = `<b>${labels[index]} :</b> ${input.value}`;
        entryCard.appendChild(p);
        input.value = "";
    });

    entryElm.appendChild(entryCard);
}




    clickElm.addEventListener("click", addInformation);