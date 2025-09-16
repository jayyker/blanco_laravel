document.addEventListener('DOMContentLoaded', function () {
    const profilesContainer = document.getElementById('profiles-container');

    async function fetchProfiles() {
        const res = await fetch('/api/students');
        const profiles = await res.json();
        renderProfiles(profiles);
    }

    function renderProfiles(profiles) {
        profilesContainer.innerHTML = `
            <h2>Profiles</h2>
            <ul>
                ${profiles.map(profile => `
                    <li>
                        ${profile.first_name} ${profile.last_name}
                        <button onclick="editProfile(${profile.id}, '${profile.first_name}', '${profile.last_name}')">Edit</button>
                        <button onclick="deleteProfile(${profile.id})">Delete</button>
                    </li>
                `).join('')}
            </ul>
        `;
    }

    window.deleteProfile = async function (id) {
        await fetch(`/api/students/${id}`, { method: 'DELETE' });
        fetchProfiles();
    };

    window.addEventListener('profilesUpdated', fetchProfiles);

    fetchProfiles();
});