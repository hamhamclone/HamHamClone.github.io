'use strict';

(function() {
    let greymarkElement = document.querySelector('.greymark');
    let shadowmarkElement = document.querySelector('.shadowmark');
    
    document.addEventListener('scroll', onScroll);
    
    function onScroll() {
        var rect1 = greymarkElement.getBoundingClientRect();
        var rect2 = shadowmarkElement.getBoundingClientRect();
        let height1 = rect1.bottom-rect1.top;
        
        if ((rect1.top+height1*0.25) < 0 && !document.body.classList.contains('shadowed')) {
            document.body.classList.add('greyed');
        }
        if (rect2.top < 0) {
            document.body.classList.add('shadowed');
            document.body.classList.remove('greyed');
        }
    }
}) ();
