// Select all side menu links in the top section of the sidebar

const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');

allSideMenu.forEach(item=> {

    const li = item.parentElement;


    item.addEventListener('click', function () {
        allSideMenu.forEach(i=> {
               
            i.parentElement.classList.remove('active');


            })
        li.classList.add('active');

    })


});


const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');

menuBar.addEventListener('click', function () {

    sidebar.classList.toggle('hide');
    
})




const searchButton = document.querySelector('#content nav form .form-input button');
const searchButtonIcon = document.querySelector('#content nav form .form-input button'); 
    const searchForm = document.querySelector('#content nav form');

    searchButton.addEventListener('click', function (e){
       if (window.innerWidth < 800) {
        e.preventDefault();
        searchForm.classList.toggle('show');

        if(searchForm.classList.contains('show')) {
            searchButtonIcon.classList.replace('bx-search',  'bx-x');
        } else{
            searchButtonIcon.classList.replace('bx-x', 'bx-search');
        }
       }

       
    })


    if(window.innerWidth < 786) {
        sidebar.classList.add('hide');
    }else if(window.innerWidth < 800){
        searchButtonIcon.classList.replace('bx-search',  'bx-x');
        searchForm.classList.remove('show');
    }

    window.addEventListener('resize', function (e){
        if (this.innerWidth < 800) {
            searchButtonIcon.classList.replace('bx-x', 'bx-search');
            searchForm.classList.remove('show');
        }
    })












