
async function loadParticipants() {

    let res = await fetch("/api/list/");
    let data = await res.json();
    let participants = data.participants;

    
    participants.sort((a, b) => b.score - a.score);

    
    document.getElementById("goldName").innerText   = participants[0] ? participants[0].name : "—";
    document.getElementById("silverName").innerText = participants[1] ? participants[1].name : "—";
    document.getElementById("bronzeName").innerText = participants[2] ? participants[2].name : "—";

    
    let tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    participants.forEach((p, i) => {
        let badge = "";

        if (i === 0)
            badge = '<span class="badge gold-badge fs-3 p-1">🥇</span>';
        else if (i === 1)
            badge = '<span class="badge silver-badge fs-3 p-1">🥈</span>';
        else if (i === 2)
            badge = '<span class="badge bronze-badge fs-3 p-1">🥉</span>';

        tbody.innerHTML += `
            <tr>
                <td class="fs-4">${i + 1} ${badge}</td>
                <td class="fs-4">${p.name}</td>
                <td class="fs-5">${p.score}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2" onclick="editScore(${p.id}, ${p.score})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteP(${p.id})">X</button>
                </td>
            </tr>
        `;
    });
}




async function editScore(id, oldScore) {
    let newScore = prompt("Enter new score:", oldScore);

    if (newScore === null || newScore.trim() === "") {
        return; 
    }

    newScore = parseInt(newScore);

    if (isNaN(newScore) || newScore < 0 || newScore > 500) {
        alert("Invalid score! Enter a number between 0 and 500.");
        return;
    }

    await fetch(`/api/update/${id}/`, {
        method: "POST",
        body: JSON.stringify({ score: newScore }),
    });

    loadParticipants();
}



async function deleteP(id) {
    await fetch(`/api/delete/${id}/`);
    loadParticipants();
}



document.getElementById("addForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let score = document.getElementById("score").value;

    await fetch("/api/add/", {
        method: "POST",
        body: JSON.stringify({ name, score }),
    });

    document.getElementById("name").value = "";
    document.getElementById("score").value = "";

    loadParticipants();
});


loadParticipants();
