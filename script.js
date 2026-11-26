
// GENERATE AI PROMPT

function generatePrompt() {

    let topic = document.getElementById("topic").value;
    let category = document.getElementById("category").value;
    let role = document.getElementById("role").value;
    let level = document.getElementById("level").value;
    let tone = document.getElementById("tone").value;
    let format = document.getElementById("format").value;
    let extra = document.getElementById("extra").value;

    if (topic.trim() === "") {
        alert("Please enter your topic!");
        return;
    }

    let prompt = `
Act as an experienced ${role}.

CONTEXT:
I am a college student.

CATEGORY:
${category}

STUDENT LEVEL:
${level}

MY TASK:
${topic}

INSTRUCTIONS:

1. Explain the topic clearly.
2. Use ${tone} language.
3. Provide practical examples.
4. Break complex concepts into simple steps.
5. Organize the answer using ${format}.
6. Make the explanation useful for college students.
7. Include important key points.
8. Provide a short summary at the end.

ADDITIONAL REQUIREMENTS:
${extra || "No additional requirements."}

Please provide an accurate, well-structured
and student-friendly answer.
`;

    document.getElementById("output").innerText = prompt;
}


// COPY PROMPT

function copyPrompt() {

    let text = document.getElementById("output").innerText;

    navigator.clipboard.writeText(text)
        .then(() => {
            alert("Prompt copied successfully!");
        })
        .catch(() => {
            alert("Unable to copy. Please copy manually.");
        });
}


// CLEAR INPUTS

function clearPrompt() {

    document.getElementById("topic").value = "";
    document.getElementById("extra").value = "";

    document.getElementById("output").innerText =
        "Your generated prompt will appear here...";
}


// READY-MADE TEMPLATES

function useTemplate(text) {

    document.getElementById("topic").value = text;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
