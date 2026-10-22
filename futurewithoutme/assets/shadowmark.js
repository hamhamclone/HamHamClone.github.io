'use strict';

(function() {
    let shadowmarkElement = document.querySelector('.shadowmark');
    
    document.addEventListener('scroll', onScroll);
    
    function onScroll() {
        var rect = shadowmarkElement.getBoundingClientRect();
        if (rect.top < 0) {
            document.body.classList.add('shadowed');
        }
    }
}) ();
