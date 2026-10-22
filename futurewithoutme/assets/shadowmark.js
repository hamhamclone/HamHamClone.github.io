'use strict';

(function() {
    let greymarkElement = document.querySelector('.greymark');
    let shadowmarkElement = document.querySelector('.shadowmark');
    
    document.addEventListener('scroll', onScroll);
    
    function onScroll() {
        var rect1 = greymarkElement.getBoundingClientRect();
        var rect2 = shadowmarkElement.getBoundingClientRect();
        
        if (rect1.top < -900 && !document.body.classList.contains('shadowed')) {
            document.body.classList.add('greyed');
        }
        if (rect2.top < 0) {
            document.body.classList.add('shadowed');
            document.body.classList.remove('greyed');
        }
    }
}) ();
