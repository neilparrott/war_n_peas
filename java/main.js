function main() {

var score = 0;

var flags_to_show = getUniqueRandomNumbers(0,countries.length-1,4);


// Get the image elements 

var img1 = document.getElementById("myImg1");
var img2 = document.getElementById("myImg2");
var img3 = document.getElementById("myImg3");

add_listener(img1);
add_listener(img2);
add_listener(img3);

// get the p element for the choose country

var choose_country = document.getElementById("selectedCountry");
choose_country.textContent=countries[flags_to_show[Math.floor(Math.random() * 3)]];
var chosen_country=choose_country.textContent;

// load the image objects for each 

img1.src = "images/" + countries[flags_to_show[0]] + "@3x.png"; // Replace with the URL of your image

img2.src = "images/" + countries[flags_to_show[1]] + "@3x.png"; // Replace with the URL of your image

img3.src = "images/" + countries[flags_to_show[2]] + "@3x.png"; // Replace with the URL of your image


// all the functions we need to run this thing

function add_listener(image_id) {
  image_id.addEventListener("click", function() { 
  score=check_answer(image_id.src,chosen_country,score);
  score_element=document.getElementById("score").textContent=score;
  reload_images();
});
}

function check_answer(image_source,chosen_country,score) {
  if (image_source.includes(chosen_country)) {
    return score += 1;
  };
    return  0 ; 
  }
  function reload_images() {
    
    flags_to_show = getUniqueRandomNumbers(0,countries.length-1,4);
   
    choose_country.textContent=countries[flags_to_show[Math.floor(Math.random() * 3)]];
    chosen_country=choose_country.textContent;
    img1.src = "images/" + countries[flags_to_show[0]] + "@3x.png"; 
    img2.src = "images/" + countries[flags_to_show[1]] + "@3x.png"; 
    img3.src = "images/" + countries[flags_to_show[2]] + "@3x.png"; 
    
  };
  function getUniqueRandomNumbers(min, max, count) {
  if (max - min + 1 < count) {
      throw new Error("Range is too small to generate the desired count of unique numbers.");
  }
  var uniqueNumbers = new Set();
  while (uniqueNumbers.size < count) {
      var randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
      if (randomNum >= 0) { 
       uniqueNumbers.add(randomNum);
      };
  };
 
  return Array.from(uniqueNumbers);
}
};
