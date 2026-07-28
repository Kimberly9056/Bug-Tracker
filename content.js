window.onload = function() {
    showContent('bug-Report'); // Call showContent with the desired option on page load
};


function showContent(option) {
    let content = '';

    if (option === 'bug-Report') {
        content = 'Content for Bug-Report option';
    } else if (option === 'create') {
        content = 'Content for Create option';
    } else if (option === 'web-Developers') {
        content = 'Content for Web-Developers option';
    }else if (option === 'analytics') {
        content = 'Content for Analytics option';
    }else if (option === 'team') {
        content = 'Content for Team option';
    }

    let dashboardContent = document.getElementById('dashboard-content');
    dashboardContent.innerHTML = content;
}
function showContent(option) {
    let content = '';

    if (option === 'bug-Report') {
        content = `
      
            
        <link rel="stylesheet" href="bug.css">
        <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'>
        
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <link rel="stylesheet" href="styles.css">
                
                <title>Bug Report</title>
            </head>
            <body>
                <div class="container">
                    <div class="content">
                        <a href="#" class="brand">
                            <i class='bx bxs-bug'></i>
                        </a>
                        <h2>Bug-Report</h2>
                        <p>What is a Bug-tracker?</p>
                        <img src="Testlio-Bug-Report-Template.webp" alt="Bug Detector Image">
                        <p>
                            A bug tracker is known for logging and monitoring bugs which are errors in software testing. This includes identifying bugs, evaluating what impact they have on the system and giving them priorities based
                            on how significant they are.
                            Now that you have some understanding of what a bug tracker is, let's demonstrate how it functions by pressing the button below.
                            This will take you to a page where one of the Confused Web Wizards (Short for CWW) (Nicolaas) worked on creating the bug reports/bug tickets.
                        </p>
                        <button type="submit" id="btn" onclick="openBugReport()">View Bug Report</button>
                    </div>
                </div>
                
            </body>
            </html>
            
            
        

        
       
    `;
    } else if (option === 'create') {
        content = `
        
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'>

            <link rel="stylesheet" href="projectscontent.css">
            
            <title>Bug Report</title>
        </head>
        <body>
            <div class="container">
                <div class="content">
                    <a href="#" class="brand">
                      <i class='bx bx-plus' ></i>
                    </a>
                    <h2>Projects</h2>
                    <p>Welcome to the projects section.
                    </p>
                    <img src= "image-42.png" alt="">
                    <p>
This is where the projects will be created and assigned to the specified individual responsible for ensuring that the projects are completed.
The CWW member responsible for this is Kuhlekonke.

                    </p>
                    <button type="submit" id="btn" onclick="openProjects()">View Projects</button>
                </div>
            </div>
            
        </body>
        </html>


        
        `;
    } else if (option === 'web-Developers') {
        content= `
        
        <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'>

                <link rel="stylesheet" href="peoplecontents.css">
                
                <title>Create People</title>
            </head>
            <body>
                <div class="container">
                    <div class="content">
                        <a href="#" class="brand">
                          <i class='bx bx-bot'></i>

                        </a>
                        <h2>People</h2>
                        
                        <img src= "people.gif" alt="">
                        <p> Welcome to the people page.

</p>
                        <p>
This is where the people responsible for the projects will be created. The CWW member who made this part is Rivoningo. Press the view people button to see the page.
                        </p>
                        <button type="submit" id="btn" onclick="openViewPeople()">View People</button>
                    </div>
                </div>
                
            </body>
            </html>


        
        
        
        
        
        `;
    }
 else if (option === 'analytics') {
    content = `

    <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'>
        
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

<link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet'>

        <link rel="stylesheet" href="analyticscontent.css">
        
        <title>Bug Report</title>
    </head>
    <body>
        <div class="container">
            <div class="content">
                <a href="#" class="brand">
                   <i class='bx bx-doughnut-chart' ></i>
                </a>
                <h2>Analytics</h2>
                
                <img src="analytics.gif" alt="Bug Detector Image">
                <p>
                     Analytics plays a vital role in our society. They provide can provide valuable insights which could be used for decision making,
   improving operations and generating revenue. In this case, to provide more accuracy in the data of the projects statuses, pie charts will be used 
   to display the data of the number of projects completed themselves. Press the button below to view the analytics page.

                </p>
                <button type="submit" id="btn" onclick="openAnalytics()">View Analytics</button>
            </div>
        </div>
       

     
        
    </body>
    </html>


    

    
    `;
}
 else if (option === 'team') {
    content = `
    
    <!DOCTYPE html>
    <html>
    <head>
        <link rel="stylesheet" type="text/css" href="team.css">
       
    </head>
    <body>
        <h1>Meet our Team</h1>
        <section id="team-profiles">
    
            <div class="profile">
                <img src="MicrosoftTeams-image (5).png" alt="Profile 1">
                <h2>Kimberly</h2>
                <p>Position: Web Developer</p>
                <p>Experience: 5 years</p>
                <button onclick="openProfile('kimberly')">View Profile</button>
            </div>
    
            <div class="profile">
                <img src="MicrosoftTeams-image (4).png" alt="Profile 2">
                <h2>Kuhlekonke</h2>
                <p>Position: UX Designer</p>
                <p>Experience: 8 years</p>
                <button onclick="openProfile('kuhlekonke')">View Profile</button>
            </div>
    
            <div class="profile">
                <img src="MicrosoftTeams-image (7).png" alt="Profile 3">
                <h2>Nicolaas</h2>
                <p>Position: Software Engineer</p>
                <p>Experience: 3 years</p>
                <button onclick="openProfile('nicolaas')">View Profile</button>
            </div>
    
            <div class="profile">
                <img src="MicrosoftTeams-image (3).png" alt="Profile 3">
                <h2>Rivoningo</h2>
                <p>Position: Software Engineer</p>
                <p>Experience: 3 years</p>
                <button onclick="openProfile('rivoningo')">View Profile</button>
            </div>
    
        </section>
        <script src="team.js"></script> 
    </body>
    </html>
    

    
    
    `;
}

     dashboardContent = document.getElementById('dashboard-content');
    dashboardContent.innerHTML = content;
}

 
 
 