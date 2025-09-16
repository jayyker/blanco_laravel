document.addEventListener('DOMContentLoaded', function () {
    const formContainer = document.getElementById('form-container');
    let editingId = null;

    function renderForm(first_name = '', last_name = '') {
        formContainer.innerHTML = `
            <h2>${editingId ? 'Edit' : 'Add'} Profile</h2>
            <form id="profile-form">
                <input type="text" id="first_name" placeholder="First Name" value="${first_name}" required>
                <input type="text" id="last_name" placeholder="Last Name" value="${last_name}" required>
                <button type="submit">${editingId ? 'Update' : 'Add'}</button>
                ${editingId ? '<button type="button" id="cancel-edit">Cancel</button>' : ''}
            </form>
        `;

        document.getElementById('profile-form').onsubmit = async function (e) {
            e.preventDefault();
            const data = {
                first_name: document.getElementById('first_name').value,
                last_name: document.getElementById('last_name').value
            };
            if (editingId) {
                await fetch(`/api/students/${editingId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                editingId = null;
            } else {
                await fetch('/api/students', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
            }
            window.dispatchEvent(new Event('profilesUpdated'));
            renderForm();
        };

        if (editingId) {
            document.getElementById('cancel-edit').onclick = function () {
                editingId = null;
                renderForm();
            };
        }
    }

    window.editProfile = function (id, first_name, last_name) {
        editingId = id;
        renderForm(first_name, last_name);
    };

    renderForm();
});