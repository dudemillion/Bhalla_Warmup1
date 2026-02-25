let sceneNumber = 1;
const image = document.getElementById("image");
const caption = document.getElementById("caption");
const button = document.getElementById("button");
const div = document.getElementById("endtext");
const back = document.getElementById("back");
const over = document.getElementById("over");
function changeImage(img) {
    image.style.opacity = 0;
    const load = new Image();
    load.src = img;
    load.onload = () => {
        image.addEventListener("transitionend", function handler() {
            image.removeEventListener("transitionend", handler);
            image.src = img;
            image.style.opacity = 1;
        });
    };
}
function advanceScene() {
    if (sceneNumber == 1) {
        changeImage("images/forest1.jpg");
        caption.innerHTML = "You are driving along the forest edge, looking for a good place to start your forest hike. Afterall, a good hike is healthy for you.";
        button.innerHTML = "Aha!";
        back.disabled = true;
        over.disabled = true;
        back.removeAttribute("hidden");
        over.removeAttribute("hidden");
        sceneNumber++;
    } else if (sceneNumber == 2) {
        changeImage("images/forest2.png");
        caption.innerHTML = "You found your starting place, and began your walk. Nice and green forest, and the path is clear and set. Although, you notice a cat off the trail.";
        button.innerHTML = "Kitty!!!";
        back.disabled = false;
        over.disabled = false;
        sceneNumber++;
    } else if (sceneNumber == 3) {
        changeImage("images/forest3.jpg");
        caption.innerHTML = "The cat's irresistable cuteness was too much to handle; you want to pet them so bad! You start to chase them through the forest... Oh. Oh shoot. You lost the cat. You look back, and you can't see the trail you came from.";
        button.innerHTML = "Oh.";
        sceneNumber++;
    } else if (sceneNumber == 4) {
        div.removeAttribute("hidden");
        button.innerHTML = "Welp.";
        button.disabled = true;
        back.hidden = "hidden";
        over.hidden = "hidden";
    } else {
        let error = document.createElement("h2");
        error.innerHTML = "Error! sceneNumber index out of range!";
    }
}
button.addEventListener("click", function() {
    advanceScene(sceneNumber);
})
back.addEventListener("click", function() {
    sceneNumber = sceneNumber - 2;
    advanceScene(sceneNumber);
})
over.addEventListener("click", function() {
    sceneNumber = 1;
    advanceScene(sceneNumber);
})
