const noteInput = document.getElementById("noteInput");
const saveButton = document.getElementById("saveButton");
const notesList = document.getElementById("notesList");
const noteCount = document.getElementById("noteCount");
const message = document.getElementById("message");

function formatDate(value) {
    return new Date(value).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short"
    });
}

function renderNotes(notes) {
    noteCount.textContent = notes.length;
    notesList.replaceChildren();

    if (notes.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.textContent = "No notes yet. Save your first thought above.";
        notesList.appendChild(empty);
        return;
    }

    notes.forEach((note) => {
        const card = document.createElement("article");
        card.className = "note-card";

        const content = document.createElement("p");
        content.textContent = note.text;

        const date = document.createElement("time");
        date.dateTime = note.created_at;
        date.textContent = formatDate(note.created_at);

        card.append(content, date);
        notesList.appendChild(card);
    });
}

async function loadNotes() {
    try {
        const response = await fetch("/notes");
        if (!response.ok) throw new Error("Could not load notes.");
        renderNotes(await response.json());
    } catch (error) {
        notesList.textContent = error.message;
    }
}

async function saveNote() {
    const text = noteInput.value;

    if (!text.trim()) {
        message.textContent = "Please write a note before saving.";
        noteInput.focus();
        return;
    }

    saveButton.disabled = true;
    message.textContent = "Saving...";
    try {
        const response = await fetch("/notes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text })
        });
        const result = await response.json();

        if (!response.ok) throw new Error(result.error || "Unable to save note.");
        noteInput.value = "";
        message.textContent = "Note saved successfully.";
        await loadNotes();
    } catch (error) {
        message.textContent = error.message;
    } finally {
        saveButton.disabled = false;
    }
}

saveButton.addEventListener("click", saveNote);
noteInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) saveNote();
});

loadNotes();
