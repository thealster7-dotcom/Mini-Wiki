//const { IndentStyle } = require("typescript");
console.log("JavaScript is linked and ready to go!");

// complex fuction
function changerest2() {
  resetColor();
  document
    .getElementById("change1")
    .setAttribute("onClick", "javascript: poppyImage();");
  document
    .getElementById("change2")
    .setAttribute("onClick", "javascript: qingImage();");
  document
    .getElementById("change3")
    .setAttribute("onClick", "javascript: opium_image();");
  document
    .getElementById("change4")
    .setAttribute("onClick", "javascript: britishFlag();");
  document.getElementById("imageswap").src = "images/placeholder.png";
  document.getElementById("textchange").innerHTML =
    "Brief overview of the opium war";
  document.getElementById("change1").classList.add("magenta");
  document.getElementById("change2").classList.add("magenta");
  document.getElementById("change3").classList.add("magenta");
  document.getElementById("change4").classList.add("magenta");
  document.getElementById("box").classList.add("black");
}

function changerest1() {
  resetColor();
  document
    .getElementById("change1")
    .setAttribute("onClick", "javascript: emanueleImage();");
  document
    .getElementById("change2")
    .setAttribute("onClick", "javascript: cavourImage();");
  document
    .getElementById("change4")
    .setAttribute("onClick", "javascript: garribaldiImage();");
  document
    .getElementById("change3")
    .setAttribute("onClick", "javascript: Italianflag();");
  document.getElementById("imageswap").src = "images/Italian-Propaganda.jpg";
  document.getElementById("textchange").innerHTML =
    "The Italian Unification";
  document.getElementById("change1").classList.add("green");
  document.getElementById("change2").classList.add("green");
  document.getElementById("change3").classList.add("white");
  document.getElementById("change4").classList.add("white");
  document.getElementById("box").classList.add("red");
  // remove color
}
function changerest3() {
  resetColor();
  document
    .getElementById("change1")
    .setAttribute("onClick", "javascript: southAfrica1();");
  document
    .getElementById("change2")
    .setAttribute("onClick", "javascript: southAfrica3();");
  document
    .getElementById("change3")
    .setAttribute("onClick", "javascript: southAfrica2();");
  document
    .getElementById("change4")
    .setAttribute("onClick", "javascript: southAfricaNelson();");
  document.getElementById("imageswap").src = "images/apartheidFlag.png";
  document.getElementById("textchange").innerHTML =
    "Basic Information Here South Africa go here";
  document.getElementById("change1").classList.add("orange");
  document.getElementById("change2").classList.add("orange");
  document.getElementById("change3").classList.add("white");
  document.getElementById("change4").classList.add("white");
  document.getElementById("box").classList.add("blue");
}
function changerest4() {
  resetColor();
  document
    .getElementById("change1")
    .setAttribute("onClick", "javascript:  AngloSoldier();");
  document
    .getElementById("change2")
    .setAttribute("onClick", "javascript: southAfrica3();");
  document
    .getElementById("change3")
    .setAttribute("onClick", "javascript: southAfrica2();");
  document
    .getElementById("change4")
    .setAttribute("onClick", "javascript: ZuluLeader();");
  document.getElementById("imageswap").src = "images/placeholder.png";
  document.getElementById("textchange").innerHTML =
    "Basic Information Here South Africa go here";
  document.getElementById("change1").classList.add("red");
  document.getElementById("change2").classList.add("blue");
  document.getElementById("change3").classList.add("red");
  document.getElementById("change4").classList.add("blue");
  document.getElementById("box").classList.add("white");
}

// non complex onclick fuctions
function southAfrica1() {
  document.getElementById("imageswap").src = "images/apartheidFlag.png";
  document.getElementById("textchange").innerHTML = "It started during colonization, when the British and Dutch would round up and keep the native African tribes on reservations, leading to the early roots of South African apartheid. Later, in 1990, a series of laws came into effect separating the white population and the black population in everything, from where they lived to daily life, even having to separate economies.";
}
function southAfrica2() {
  document.getElementById("imageswap").src = "images/Apartheid.jpg";
  document.getElementById("textchange").innerHTML = "It left a deep divide in wealth, and huge parts of the country are now disproportionately impoverished compared to the more white areas of the nation. The top  10% of the nation hold over 80% of the money. Many families are also in a state of perpetual poverty due to the lack of access to property, good education, and well-paying jobs.";
}
function southAfrica3() {
  document.getElementById("imageswap").src = "images/choking_child.jpg";
  document.getElementById("textchange").innerHTML = "In 1967, student-led protests against a newly implemented policy that all classes had to be taught in Afrikaans, considered the language of the ruling white at the time, fueled violent political crackdowns and international sanctions on South Africa.";
}
function southAfricaNelson() {
  document.getElementById("imageswap").src = "images/Nelson_mandela.jpg";
  document.getElementById("textchange").innerHTML = "A  deeply controversial figure, considered a terrorist by some, Nelson Mandela first started with peaceful protest, organizing marches, protests, and civil disobedience; he tried to find a way to peacefully resist. But when police killed sixty-nine unarmed demonstrators, Mandela decided that it was enough, and he began helping lead a resistance movement and sabotage key infrastructure. When he was arrested in 1962 and was sentenced to life, he spent seventy-two years in prison before he was released in 1989, and in 1990 he helped lead negotiations with the transition government, negotiating better rights for black South Africans.";
}
function britishFlag() {
  document.getElementById("imageswap").src = "images/British_flag.png";
  document.getElementById("textchange").innerHTML =
    "The British wished to open up the Chinese market because they promised their merchants that any lost profit would be paid for by the crown. This was further inflated by the East India Trading Company, which actively inflated the price of Opium, to give more reason for the British to go to war with the Qing";
}
function cavourImage() {
  document.getElementById("imageswap").src = "images/Giussepe-Mazini.jpg";
  document.getElementById("textchange").innerHTML =
    "This is Giuseppe Mazzini, founder of the Young Italy movement. He wrote from Marseille after having to flee his home nation to avoid political persecution, pushing for an independent republican* Italy, which at the time was under the control and influence of France and Austria, who propped up and kept the Italian nations and city-states in constant conflict and fear of each other so they would not unify into a coherent unified nation. Giuseppe Mazzini aimed at the youth of Italy, who were unbiased and untouched by the politics of the Italian peninsula at the time, aiming to break down the differences between the different regions and form a coherent Italian identity. Side Note, Italy was a patchwork of languages, so even neighboring towns could not understand what the other was saying, further making it even more difficult for unification efforts.Republican ,Republican in this context is not a political party but someone who wishes for a republic.";
}
function emanueleImage() {
  document.getElementById("imageswap").src = "images/emanuele.jpg";
  document.getElementById("textchange").innerHTML = "Re Emanuele II was the first king of a unified Italy. He took advantage of the fact that the major European powers were distracted or otherwise occupied, and allied with France to counter Austria’s power, in exchange for ceding the Duchy of Savoy to France. He also sparked pro-unification uprisings in the pro-Austrian nations as an excuse to declare war on Austria.";
}
function garribaldiImage() {
  document.getElementById("imageswap").src = "images/garribaldi.jpg";
  document.getElementById("textchange").innerHTML = "This is Giuseppe Garibaldi, otherwise known as Il Eroe dei Due Mondi (The Hero of Two Worlds); he has obtained an almost mythological place in Italian history. A highly skilled general, he was banished from his home nation, Il Regno di Piemonte ( The Kingdom of Piedmont), for trying to organize a mutiny on a ship to spark a rebellion, but the plan failed, and he fled to Brazil, where he took up the cause of the Farroupilhas (aka the Ragamuffins), cattle farmers fighting against the Brazilian Empire for ruining their way of life by importing cheap dried meats, crippling the income of the Farroupilhas; in this war and several other wars is where his knack and talent as a skilled leading volunteer irregular soldiers and guerilla war fare on both land and sea. He spent 12 years in Brazil, eventually forming his signature unit, a band of volunteer Italian soldiers who donned their distinctive red shirts and stood out long before his return to Italy; he ended up fighting in both of the wars of Il Risorgimento ( Italian Unification), culminating with his expedition in 1860 where he and 1000 volunteer soldiers took on and overthrew the professionally trained army of Il Regno delle Due Sicilie ( Kingdom of the Two Sicilies), leading to the creation of Il Regno d'Italia ( Kingdom of Italy)";
}
function qingImage() {
  document.getElementById("imageswap").src = "images/Qing_flag.png";
  document.getElementById("textchange").innerHTML = "The British and Qing draw closer to war after some drunken British sailors kill a Chinese peasant and refuse to hand over the guilty to the Qing authorities, further escalating the situation, though it does not spark the war, which happens later when a British captain by the name of Charles Eliot asks a Qing village to provide his ships with food, and they refuse, so Charles Eliot opens fire on the village, sparking the war.";
}
function opium_image() {
  document.getElementById("imageswap").src = "images/Opium_image.jpg";
  document.getElementById("textchange").innerHTML = "The end of the First Opium War deeply impacted China; they were forced to cede over five treaty ports* along with Hong Kong to the British, and to forcibly disband the Canton trade monopoly*. This has a major impact on the modern day for Hong Kong specifically: the British occupation of Hong Kong for over a century, deeply influencing Hong Kong's legal, social and economic development. *Treaty Port: A treaty port is a form of recompense as a form of war reparations and does give a nation easier access to the nation's market or serve as a stepping point to a more lucrative market. * Canton Trade Monopoly: A system in China at the time implemented by the Qing which restricted trade for foreign merchants to specific Chinese guilds, leaving the merchants often in an unfavorable position.";
}
function poppyImage() {
  document.getElementById("imageswap").src = "images/Opium_poppy.jpg";
  document.getElementById("textchange").innerHTML = "The British at the time had an interest in trade goods offered by the Qing, such as tea, silk, and porcelain, but the Qing did not have anything they wanted from the British, and the British were losing money. So they began selling opium to the Qing to make a profit, but this had a side effect: a lot of the Chinese population was becoming addicted to opium. The Qing government, alarmed by this, burnt massive stockpiles of opium and detained foreign traders.";
}
function britishFlag2() {
  document.getElementById("imageswap").src = "images/British_flag.png";
  document.getElementById("textchange").innerHTML =
    "They Kinda started the war";
}
function Italianflag() {
  document.getElementById("imageswap").src = "images/Italian_flag.webp";
  document.getElementById("textchange").innerHTML =
    "After one of the greatest political upsets of the time, it shook up the great powers of the time, who intentionally kept Italy divided and weak, playing the local warring cities against each other. Though, for better or worse, it helped set up the future of Europe. Though it brought many things that otherwise might have happened differently or not at all. The electric battery and the wireless radio were invented by Italians, but also several companies in the US have deep Italian roots that you might not expect; the Bank of America was founded by Italians and was first known as the Bank of Italy, specifically to help and aid Italian immigrants in San-Fransisco, who were neglected by the government";
}
function AngloSoldier() {
  document.getElementById("imageswap").src = "images/British-Soldier.jpg";
  document.getElementById("textchange").innerHTML = "British Soldier";
}
function ZuluLeader() {
  document.getElementById("imageswap").src = "images/Cetshwayo.jpg";
  document.getElementById("textchange").innerHTML = "Zulu Leader";
}
function resetColor() {
  document
    .getElementById("change1")
    .classList.remove(
      "white",
      "white_2",
      "orange",
      "blue",
      "black",
      "red",
      "green",
      "pink",
      "purple",
      "magenta"
    );
  document
    .getElementById("change2")
    .classList.remove(
      "white",
      "white_2",
      "orange",
      "blue",
      "black",
      "red",
      "green",
      "pink",
      "purple",
      "magenta"
    );
  document
    .getElementById("change3")
    .classList.remove(
      "white",
      "white_2",
      "orange",
      "blue",
      "black",
      "red",
      "green",
      "pink",
      "purple",
      "magenta"
    );
  document
    .getElementById("change4")
    .classList.remove(
      "white",
      "white_2",
      "orange",
      "blue",
      "black",
      "red",
      "green",
      "pink",
      "purple",
      "magenta"
    );
  document
    .getElementById("box")
    .classList.remove(
      "white",
      "white_2",
      "orange",
      "blue",
      "black",
      "red",
      "green",
      "pink",
      "purple",
      "magenta"
    );
}
