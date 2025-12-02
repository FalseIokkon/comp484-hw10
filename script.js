$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used.
    
    // Called function to update the name, happiness, and weight of our pet in our HTML
    checkAndUpdatePetInfoInHtml();
  
    // When each button is clicked, it will "call" function for that button (functions are below)
    $('.treat-button').click(clickedTreatButton);
    $('.play-button').click(clickedPlayButton);
    $('.exercise-button').click(clickedExerciseButton);
    $('.sleep-button').click(clickedSleepButton);


  
    
  })
  
    // Add a variable "pet_info" equal to a object with the name (string), weight (number), and happiness (number) of your pet
    var pet_info = {name:"My Pet Name", weight:"10", happiness:10, sleep_counter: 0};
  
    function clickedTreatButton() {
      // Increase pet happiness
      // Increase pet weight
      pet_info.happiness = Math.max(0, pet_info.happiness + 2);
      pet_info.weight = Math.max(0, pet_info.weight + "1")
      showPopup("Thanks for the treat!")
      showPetImage("Food")
      updatePetInfoInHtml();

    }
    
    function clickedPlayButton() {
      // Increase pet happiness
      // Decrease pet weight
      pet_info.happiness = Math.max(0, pet_info.happiness + 1)
      pet_info.weight = Math.max(0, pet_info.weight - 1)
      showPopup("Yay! I love playing!")
      showPetImage("Happy")
      updatePetInfoInHtml();

    }
    
    function clickedExerciseButton() {
      // Decrease pet happiness
      // Decrease pet weight
      pet_info.happiness = Math.max(0, pet_info.happiness - 2)
      pet_info.weight = Math.max(0, pet_info.weight - 1)
      showPopup("I hate exercising!")
      showPetImage("Sad")
      updatePetInfoInHtml()

    }

    function clickedSleepButton() {
      // Reset attributes to default
      pet_info.happiness = 10
      pet_info.weight = 10
      pet_info.sleep_counter += 1
      showPopup("Going to sleep now! zzzz")
      showPetImage("Tired")

      updatePetInfoInHtml()
    }
  
    function checkAndUpdatePetInfoInHtml() {
      updatePetInfoInHtml();
    }

    function showPopup(message) {
      $('#popup').text(message).fadeIn(300).delay(1500).fadeOut(300);
    }

        
    // Updates your HTML with the current values in your pet_info object
    function updatePetInfoInHtml() {
      $('.name').text(pet_info['name']);
      $('.weight').text(pet_info['weight']);
      $('.happiness').text(pet_info['happiness']);
      $('.sleep_counter').text(pet_info['sleep_counter']);

    }

    function showPetImage(tempImage) {
      $('.pet-image').attr('src', 'images/' + tempImage + '.png');

      setTimeout(function() {
        $('.pet-image').attr('src', 'images/Regular.png');
      }, 1500);
    }

    function playSound(filename) {
      const audio = new Audio('sounds/' + filename + '.mp3');
      audio.play();
    }


  