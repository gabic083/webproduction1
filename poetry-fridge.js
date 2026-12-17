
const workspace = document.getElementById("poem-workspace");

const resetButton = document.getElementById("reset-button");
const shuffleButton = document.getElementById("shuffle-button");

// The original poem, separated into its original lines

const poemLines = [
    "Please! Keep",
    "reading me",
    "Blake",
    "because you’re going to make",
    "me the greatest",
    "poet of",
    "all time",
    "",
    "Keep smoothing",
    "the stones in the",
    "driveway",
    "let me fry an egg",
    "on your ass",
    "& I’ll pick up",
    "the mail.",
    "",
    "I feel your",
    "absence in",
    "the morning",
    "& imagine your",
    "instant mouth",
    "let me move",
    "in with you—",
    "Travelling",
    "wrapping your limbs",
    "on my back",
    "I grow man woman",
    "Child",
    "I see wild wild wild",
    "",
    "Keep letting the",
    "day be massive",
    "Unlicensed",
    "Oh please have",
    "my child",
    "I’m a little",
    "controlling",
    "Prose has some",
    "Magic. Morgan",
    "had a",
    "whore in",
    "her lap. You",
    "Big fisherman",
    "I love my",
    "Friends.",
    "",
    "I want to lean",
    "my everything",
    "with you",
    "make home for your hubris",
    "I want to read the words you circld over and over again",
    "A slow skunk walking across the road",
    "Yellow, just kind",
    "of pausing",
    "picked up the warm",
    "laundry. I just saw a coyote",
    "tippy tippy tippy",
    "I didn’t tell you about the creature with hair",
    "long hair, it was hit by cars on the highway",
    "Again and again. It had long grey hair",
    "It must’ve been a dog; it could’ve been",
    "Ours. Everyone loses their friends.",
    "",
    "I couldn’t tell anyone about this sight.",
    "Each defeat",
    "Is sweet..."
];


// CREATE THE MAGNETS

function createPoem() {

    workspace.innerHTML = "";

    poemLines.forEach(function(line) {

        const lineContainer = document.createElement("div");
        lineContainer.classList.add("poem-line");

        // Keep the empty lines between stanzas

        if (line === "") {
            lineContainer.classList.add("empty-line");
        }

        // Separate every line into individual words

        const words = line.split(/\s+/).filter(Boolean);

        words.forEach(function(word) {

            const magnet = document.createElement("span");

            magnet.classList.add("word-magnet");
            magnet.textContent = word;

            lineContainer.appendChild(magnet);

            dragElement(magnet);

        });

        workspace.appendChild(lineContainer);

    });

}


// MAKE EACH MAGNET DRAGGABLE

function dragElement(magnet) {

    magnet.onpointerdown = function(e) {

        e.preventDefault();

        const magnetRect = magnet.getBoundingClientRect();
        const workspaceRect = workspace.getBoundingClientRect();

        // Remember where the magnet was picked up

        const offsetX = e.clientX - magnetRect.left;
        const offsetY = e.clientY - magnetRect.top;

        // Move the magnet into the main workspace

        magnet.style.position = "absolute";
        magnet.style.left =
            (magnetRect.left - workspaceRect.left -
             workspace.clientLeft + workspace.scrollLeft) + "px";

        magnet.style.top =
            (magnetRect.top - workspaceRect.top -
             workspace.clientTop + workspace.scrollTop) + "px";

        magnet.style.margin = "0";

        workspace.appendChild(magnet);

        magnet.classList.add("dragging");

        // Move the magnet with the cursor

        function elementDrag(e) {

            const rect = workspace.getBoundingClientRect();

            let newLeft =
                e.clientX - rect.left - workspace.clientLeft +
                workspace.scrollLeft - offsetX;

            let newTop =
                e.clientY - rect.top - workspace.clientTop +
                workspace.scrollTop - offsetY;

            // Keep the magnet inside the workspace

            newLeft = Math.max(
                0,
                Math.min(newLeft, workspace.clientWidth - magnet.offsetWidth)
            );

            newTop = Math.max(
                0,
                Math.min(newTop, workspace.scrollHeight - magnet.offsetHeight)
            );

            magnet.style.left = newLeft + "px";
            magnet.style.top = newTop + "px";

        }

        // Stop dragging when the pointer is released

        function stopElementDrag() {

            magnet.classList.remove("dragging");

            document.removeEventListener("pointermove", elementDrag);
            document.removeEventListener("pointerup", stopElementDrag);

        }

        document.addEventListener("pointermove", elementDrag);
        document.addEventListener("pointerup", stopElementDrag);

    };

}


// RESTORE THE ORIGINAL POEM

function resetPoem() {

    createPoem();

}


// SCATTER THE WORDS RANDOMLY

function shufflePoem() {

    const magnets = Array.from(
        workspace.querySelectorAll(".word-magnet")
    );

    const workspaceWidth = workspace.clientWidth;
    const workspaceHeight = workspace.scrollHeight;

    magnets.forEach(function(magnet) {

        magnet.style.position = "absolute";
        magnet.style.margin = "0";

        workspace.appendChild(magnet);

        const maxLeft = workspaceWidth - magnet.offsetWidth;
        const maxTop = workspaceHeight - magnet.offsetHeight;

        const randomLeft = Math.random() * Math.max(0, maxLeft);
        const randomTop = Math.random() * Math.max(0, maxTop);

        magnet.style.left = randomLeft + "px";
        magnet.style.top = randomTop + "px";

        // Give each magnet a slightly different angle

        const rotation = Math.random() * 6 - 3;

        magnet.style.transform = "rotate(" + rotation + "deg)";

    });

}


// BUTTON EVENTS

resetButton.addEventListener("click", resetPoem);

shuffleButton.addEventListener("click", shufflePoem);


// LOAD THE ORIGINAL POEM WHEN THE PAGE OPENS

createPoem();
