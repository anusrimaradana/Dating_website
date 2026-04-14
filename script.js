        document.addEventListener('DOMContentLoaded', function() {//this line make sure that function is executed
            //only after the entire page is loaded
            document.getElementById('logoutBtn').addEventListener('click', function() {
                gotologin(); //on clicking on the logout button it executes gotologin function
            })
        });

        function gotologin() {
            window.location.href = "./login.html" //redirects to login.html page 
        }

        document.addEventListener('DOMContentLoaded', function() {//this line make sure that function is executed
            //only after the entire page is loaded
            document.getElementById('scrollBtn').addEventListener('click', function() {
                gotoscroll_or_swipe() //on clicking on the scrollbutton it executes this function 
            })
        });

        function gotoscroll_or_swipe() {
           window.location.href = "./scroll_or_swipe.html" //redirects to scroll_or_swipe.html page
        }
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('findBtn').addEventListener('click', function(event) {
                event.preventDefault(); // Prevent default form submission
                findPerfectMatch() //executes findperfectmatch function
            })
        })
        
        function findPerfectMatch() {
            const age=document.getElementById('age').value; //fetches the age from the form filled by the user
            if (age < 18 ){  //checks if age is greater than 18 if not then it gives the following alert message
                alert(`Oops, you're not old enough to unlock this level of life yet.`)
                return; //if age is <18 it gives alert and exits from the function findperfectmatch()
            }
            // Get user input from the form which is filled .
            const yearOfStudy = document.getElementById('year').value; //get the yearofstudy
            const selectedInterests = Array.from(document.querySelectorAll('input[name="interests"]:checked')).map(input => input.value);//this line of code gives you array of intrests selected in the form
            //document.querySelectorAll gives an object which satisfies the given conditions so we are converting it into array and then mapping to get value.
            //array.from() is used to create arrays in javascript
            const selectedHobbies = Array.from(document.querySelectorAll('input[name="hobbies"]:checked')).map(input => input.value); //this line of code gives you array of hobbies filled in the form 
            let userGender = document.querySelector('input[name="gender"]:checked').value; //this gives you the gender of the person filling the form
            let priority = document.querySelector('input[name="priority"]:checked').value; //this gives you the priority of the person filling the form
            if (!yearOfStudy || selectedInterests.length === 0 || selectedHobbies.length === 0) {
                alert("Please fill out all fields before finding a match."); //this alert is shown when the person don not fill intrests or hobbies or both.
                return; //this ends the findPerfectMatch function here and person can continue filling his choices or details.
            }
            let scoredStudents;
            // Fetch the student data from the JSON file
            fetch('students.json')
                .then(response => {  //promise 1
                    if (!response.ok) {
                        throw new Error('Network response was not ok'); //in js the "new" keyword is used to create an instance of Error object.
                    }
                    return response.json(); //response.json() is used to extract JSON data from an HTTP response object.
                })
                .then(studentsData => { //promise 2
                    // Filter students based on opposite gender 
                    const matchedStudents = studentsData.filter(student => { 
                        return (student.Gender !== userGender   //matchedStudents contain only those students whose gender is not same as the one who is filling the form.
                            );
                    });
                    
                if (priority === "year") {  //execution enters into this block if prority given by user is year
                    // Calculate scores for each matched student based on matches
                     scoredStudents = matchedStudents.map(student => {
                        let score = 0; //initialising the score of all profiles to be 0
        
                        // Calculate scores based on matches
                        if (student.Interests.some(interest => selectedInterests.includes(interest))) {
                            score += 10; // Perfect score for interests match i.e score will be increased by 10 for each interest matched
                        }
                        if (student.Hobbies.some(hobby => selectedHobbies.includes(hobby))) {
                            score += 10; // Perfect score for hobbies match
                        }
                        if (student["Year of Study"] == yearOfStudy) {
                            score += 150; // Perfect score for year of study match
                        }
                       // alert(`score is : ${score}`);
                        return { student, score };  //scoredStudents will contain objects with properties of each of the object as student ,score.
                        
                    });
                }
                if (priority === "hobbies")  {     //execution enters into this block if prority given by user is hobbies
                    // Calculate scores for each matched student based on matches
                     scoredStudents = matchedStudents.map(student => {
                        let score = 0; //initialising the score of all profiles to be 0
        
                        // Calculate scores based on matches
                        if (student.Interests.some(interest => selectedInterests.includes(interest))) {
                            score += 10; // Perfect score for interests match
                        }
                        if (student.Hobbies.some(hobby => selectedHobbies.includes(hobby))) {
                            score += 100; // Perfect score for hobbies match
                        }
                        if (student["Year of Study"] == yearOfStudy) {
                            score += 10; // Perfect score for year of study match
                        }
                       // alert(`score is : ${score}`);
                        return { student, score };  //scoredStudents will contain objects with properties of each of the object as student ,score.
                        
                    });
                }
                if (priority === "interests")  {   //execution enters into this block if prority given by user is interests
                      
                    // Calculate scores for each matched student based on matches
                     scoredStudents = matchedStudents.map(student => {
                        let score = 0; //initialising the score of all profiles to be 0
        
                        // Calculate scores based on matches
                        if (student.Interests.some(interest => selectedInterests.includes(interest))) {
                            score += 100; // Perfect score for interests match
                        }
                        if (student.Hobbies.some(hobby => selectedHobbies.includes(hobby))) {
                            score += 10; // Perfect score for hobbies match
                        }
                        if (student["Year of Study"] == yearOfStudy) {
                            score += 10; // Perfect score for year of study match
                        }
                        //alert(`score is : ${score}`);
                        return { student, score };  //scoredStudents will contain objects with properties of each of the object as student ,score.
                        
                    });
                }
                    
                if(priority === "anything") {   
                    // Calculate scores for each matched student based on matches
                     scoredStudents = matchedStudents.map(student => {
                        let score = 0; //initialising the score of all profiles to be 0
        
                        // Calculate scores based on matches
                        if (student.Interests.some(interest => selectedInterests.includes(interest))) {
                            score += 50; // Perfect score for interests match
                        }
                        if (student.Hobbies.some(hobby => selectedHobbies.includes(hobby))) {
                            score += 30; // Perfect score for hobbies match
                        }
                        if (student["Year of Study"] == yearOfStudy) {
                            score += 100; // Perfect score for year of study match
                        }
                       // alert(`score is : ${score}`);
                        return { student, score };  //scoredStudents will contain objects with properties of each of the object as student ,score.
                        
                    });
                }
                   
                    // Sort scored students by descending score
                    scoredStudents.sort((a, b) => b.score - a.score);
                    //if two profiles have same match then the one whose details are first in students.json file will be matched
        
                    // Get the best match (highest scoring student)
                    const bestMatch = scoredStudents.length > 0 ? scoredStudents[0].student : null;
                     
                    // Display the matched profile or handle no match found
                    if (bestMatch) {
                        const matchedRollNumber = bestMatch["IITB Roll Number"];
                       // alert(`bestmatch is : ${matchedRollNumber}`)
                        //alert(`Matched Roll Number from script: ${matchedRollNumber}`); // Display matched roll number in alert
                        window.location.href = `match.html?matchedId=${matchedRollNumber}`;  //if there is perfect match then itredirects to match.html sends the roll no of that match to match.html.   
                    } else {
                        alert("Sorry, no perfect match found based on your preferences."); //shows alert when there is no match
                    }
                })
                .catch(error => {
                    console.error('There was a problem fetching the student data:', error); //used to handle error regarding fetching data from json file
                });
        }
        