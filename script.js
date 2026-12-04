// FOUR TEAM MEMBERS' INFORMATION

const members = [
    {
        name: "Rakshita Sanjay Sadare",
        role: "Computer Science & Engg",
        email: "rakshitasadare@gmail.com",
        phone: "+91 8277528706",
        SSLC: "95%",
        Diploma: "77.30%",
        Fathername: "Sanjay Sadare",
        Mothername: "Renuka Sadare",
        address: "Nekar nagar, Ranadamma colony, Hubli-580024, Karnataka, India",
        education: "B.E. Computer Science",
        college: "SKSVMACET",
        skills: "HTML, CSS, JavaScript, C Programming",
        objective: "To develop my technical skills and build useful software applications.",
        project: "Team Portfolio Website",
        initials: "M1"
    },

    {
        name: "Sana Babakkanavar",
        role: "Computer Science & Engg",
        email: "sanaqueen931@gmail.com",
        phone: "+91 9483225159",
        SSLC: "80.5%",
        Diploma: "67%",
        Fathername: "Shareef Babakkanavar",
        Mothername: "Reshma Babakkanavar",
        address: " Swaraj nagar montur road Hubli, Karnataka, India",
        education: "B.E. Computer Science",
        college: "SKSVMACET",
        skills: "Python, Java, DBMS, C Programming",
        objective: "To learn new technologies and become a skilled software developer.",
        project: "Student Management System",
        initials: "M2"
    },

    {
        name: "Sanjana Wadekar",
        role: "Computer Science & Engg",
        email: "sanjanaw2627@gmail.com",
        phone: "+91 9482594905",
        SSLC: "66%",
        Diploma: "71.30%",
        Fathername: "Vasudev Wadekar",
        Mothername: "Shilpa Wadekar",
        address: "3rd cross sainagar unkal hubballi Karnataka, India",
        education: "B.E. Computer Science",
        college: "SKSVMACET",
        skills: "HTML, CSS, Java, SQL",
        objective: "To improve my programming knowledge and contribute to innovative projects.",
        project: "Web Development Project",
        initials: "M3"
    },

    {
        name: "Chetana S.K",
        role: "Computer Science &Engg",
        email: "chetanas@kgmail.com",
        phone: "+91 8073845775",
        SSLC: "98%",
        Puc: "92%",
        Fathername: "Sharanappa",
        Mothername: "Soujanya",
        address: "tq/kushtagi dis/koppal tavaragera Karnataka, India",
        education: "B.E. Computer Science",
        college: "Your College Name",
        skills: "JavaScript, C, Python, Communication",
        objective: "To apply my knowledge to real-world software development.",
        project: "Team Portfolio Website",
        initials: "M4"
    }
];

// DISPLAY FOUR MEMBER CARDS

const container = document.getElementById("memberContainer");

function displayMembers() {
    container.innerHTML = "";

    members.forEach((member, index) => {
        const card = document.createElement("div");

        card.className = "member-card";

        card.innerHTML = `
            <div class="avatar">
                <img src="./images/member${index + 1}.jpeg"
                     alt="${member.name}">
            </div>

            <h3>${member.name}</h3>
            <p>${member.role}</p>

            <button onclick="showBiodata(${index})">
                View Biodata
            </button>

            <button onclick="showResume(${index})">
                View Resume
            </button>
        `;

        container.appendChild(card);
    });
}

// DISPLAY BIODATA

function showBiodata(index) {
    const member = members[index];

    document.getElementById("profileDetails").innerHTML = `
        <h2 class="profile-title">Member Biodata</h2>

        <div class="profile-info">

            <h3>Personal Information</h3>

            <p><b>Name:</b> ${member.name}</p>
            <p><b>Role:</b> ${member.role}</p>
            <p><b>Email:</b> ${member.email}</p>
            <p><b>Phone:</b> ${member.phone}</p>
            <p><b>Address:</b> ${member.address}</p>

            <h3>Educational Details</h3>

            <p><b>Education:</b> ${member.education}</p>
            <p><b>College:</b> ${member.college}</p>

            <h3>Skills</h3>

            <p>${member.skills}</p>

            <h3>GitHub</h3>

            <p>
                <a href="${member.github}" target="_blank">
                    Visit GitHub Profile
                </a>
            </p>

        </div>

        <div class="profile-actions">
            <button onclick="printProfile()">Print Biodata</button>
        </div>
    `;

    openModal();
}

// DISPLAY RESUME

function showResume(index) {
    const member = members[index];

    document.getElementById("profileDetails").innerHTML = `
        <div class="resume-page">

            <h1>${member.name}</h1>
            <h3>${member.role}</h3>

            <p><b>Email:</b> ${member.email}</p>
            <p><b>Phone:</b> ${member.phone}</p>
            <p><b>Address:</b> ${member.address}</p>

            <hr>

            <h3>CAREER OBJECTIVE</h3>
            <p>${member.objective}</p>

            <hr>

            <h3>EDUCATIONAL QUALIFICATION</h3>
            <p>${member.education}</p>
            <p>${member.college}</p>

            <hr>

            <h3>TECHNICAL SKILLS</h3>
            <p>${member.skills}</p>

            <hr>

            <h3>ACADEMIC PROJECT</h3>
            <p>${member.project}</p>

            <hr>

            <h3>GITHUB PROFILE</h3>
            <p>
                <a href="${member.github}" target="_blank">
                    Visit GitHub
                </a>
            </p>

            <div class="profile-actions">
                <button onclick="printProfile()">
                    Download Resume as PDF
                </button>
            </div>

        </div>
    `;

    openModal();
}

// OPEN MODAL

function openModal() {
    document.getElementById("profileModal").style.display = "block";
    document.body.style.overflow = "hidden";
}

// CLOSE MODAL

function closeProfile() {
    document.getElementById("profileModal").style.display = "none";
    document.body.style.overflow = "auto";
}

// PRINT OR SAVE RESUME

function printProfile() {
    window.print();
}

// CLOSE MODAL WHEN CLICKING OUTSIDE

window.addEventListener("click", function(event) {
    const modal = document.getElementById("profileModal");

    if (event.target === modal) {
        closeProfile();
    }
});

// DISPLAY MEMBERS WHEN WEBSITE LOADS

displayMembers();