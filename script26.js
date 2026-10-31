const topBtn = document.getElementById("topBtn");

wind0w.onscroll = function() {
    if (
        document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300
    ) {
        topBtn.style.display = "block";
    }else {
        topBtn.style.display = "none";
    }     
    };

    topBtn.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    });

    //Form Handling
    document.getElementById("contact-form").addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const msg = document.getElementById("form-msg");

        if(name && email && message) {
            msg.textContent = "Thank you for reaching us in good time to inform us!";
            msg.style.color = "green";
            this.reset();
        }else {
            msg.textContent = "Please fill in the all fields";
            msg.style.color = "Red";
        }
        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Message:", message);

    });