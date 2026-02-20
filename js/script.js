<script>
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const message = document.getElementById("formMessage");

    message.style.color = "#ffcc00";
    message.textContent = "✅ Merci ! Votre message a été envoyé avec succès.";

    this.reset();

    setTimeout(() => {
        message.textContent = "";
    }, 4000);
});
</script>
