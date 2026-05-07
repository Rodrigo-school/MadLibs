function generateStory(){
    let adj = document.getElementById("adj").value;
    let place = document.getElementById("place").value;
    let noun = document.getElementById("noun").value;
    let pluralNoun = document.getElementById("pluralNoun").value;
    let verb = document.getElementById("verb").value;
    let number = document.getElementById("num").value;

    const story = `Attention! the year is 3026. A group of ${adj} explorers just landed on ${place}.
     They werent looking for gold, they were searching for the legendary ${noun}. Suddenly, out of nowhere
     ${number} giant ${pluralNoun} began to ${verb}! It was the stupidest thing I have ever programmed.`;

     console.log (story)

    const output = document.getElementById("storyInput");
    output.style.display = "block";
    output.innerText = story;
}