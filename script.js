function showModal() {
    document.getElementById('credit-used-modal').style.display = 'block';
}

function closeModal() {
    document.getElementById('credit-used-modal').style.display = 'none';
}

document.getElementById('info-button').onclick = showModal;
document.querySelector('.close-button').onclick = closeModal;

window.onclick = function(e) {
    if (e.target.id == 'credit-used-modal') {
        closeModal();
    }
}