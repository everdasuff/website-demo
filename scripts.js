// Function to expand the clicked image
function expandImage(imgElement) {
    var modal = document.getElementById("imageModal");
    var expandedImage = document.getElementById("expandedImage");

    // Set the source of the modal image to the clicked image
    expandedImage.src = imgElement.src;

    // Show the modal
    modal.style.display = "flex";
}

// Function to close the modal
function closeModal() {
    var modal = document.getElementById("imageModal");

    // Hide the modal
    modal.style.display = "none";
}

// Close modal if user clicks outside the image
window.onclick = function(event) {
    var modal = document.getElementById("imageModal");
    if (event.target === modal) {
        closeModal();
    }
}

// Function to toggle the display of the navbar menu on smaller screens
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active'); // Toggle 'active' class to show or hide the menu
}



