// SKILL INFORMATION

const skills = {

    html: {
        title: "HTML",
        description: "HTML stands for HyperText Markup Language. It is the standard language used to create the structure of web pages.",

        uses: "HTML is used to organize website content such as headings, paragraphs, images, links, buttons, and forms.",

        topics: "HTML Elements\nHTML Tags\nHeadings and Paragraphs\nLinks and Images\nLists and Tables\nForms",

        learning: "I am learning how to structure web pages using HTML and how different elements work together to create a website."
    },

    css: {
        title: "CSS",
        description: "CSS stands for Cascading Style Sheets. It is used to control the appearance and design of a website.",

        uses: "CSS is used to add colors, backgrounds, layouts, spacing, fonts, animations, and responsive designs to websites.",

        topics: "CSS Selectors\nColors and Backgrounds\nFonts and Text\nMargins and Padding\nFlexbox and Grid\nResponsive Design",

        learning: "I am learning how to style websites, organize layouts, and make web pages look more attractive and responsive."
    },

    javascript: {
        title: "JavaScript",
        description: "JavaScript is a programming language that makes websites interactive and dynamic.",

        uses: "JavaScript is used to create interactive buttons, navigation menus, animations, forms, and other website functions.",

        topics: "Variables\nData Types\nFunctions\nConditions\nLoops\nArrays\nDOM Manipulation\nEvents",

        learning: "I am learning the basics of JavaScript, including variables, functions, conditions, and how to make websites interactive."
    },

    problem: {
        title: "Problem Solving",
        description: "Problem solving is the ability to understand challenges, analyze situations, and find effective solutions.",

        uses: "Problem solving is used in programming to identify errors, understand problems, develop solutions, and improve code.",

        topics: "Logical Thinking\nCritical Thinking\nDebugging\nBreaking Problems into Smaller Steps\nAlgorithm Basics",

        learning: "I am learning how to approach programming problems step by step, identify mistakes, and find solutions through logical thinking."
    }

};


// DISPLAY SKILL INFORMATION

const skillTitle = document.getElementById("skillTitle");

if (skillTitle) {

    const params = new URLSearchParams(window.location.search);
    const skillName = params.get("name");

    const selectedSkill = skills[skillName];

    if (selectedSkill) {

        document.title = selectedSkill.title + " | Mark's Portfolio";

        skillTitle.textContent = selectedSkill.title;

        document.getElementById("skillDescription").textContent =
            selectedSkill.description;

        document.getElementById("skillUses").textContent =
            selectedSkill.uses;

        document.getElementById("skillTopics").textContent =
            selectedSkill.topics;

        document.getElementById("skillLearning").textContent =
            selectedSkill.learning;

    } else {

        skillTitle.textContent = "Skill Not Found";

        document.getElementById("skillDescription").textContent =
            "The skill you are looking for does not exist.";

        document.getElementById("skillUses").textContent = "";

        document.getElementById("skillTopics").textContent = "";

        document.getElementById("skillLearning").textContent = "";

    }
}


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {
        navbar.classList.toggle("active");
    });

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navbar.classList.remove("active");
        });
    });

}


// AUTOMATIC COPYRIGHT YEAR

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}
