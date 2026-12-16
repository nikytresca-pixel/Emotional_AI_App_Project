
$(document).ready(function() {

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) createNeuralNetwork();
    // Animate menu on load
    setTimeout(function() {
        $('.menu').css({
            opacity: '1',
            transform: 'translateY(0)'
        }).css('transition', 'all 0.8s ease');
    }, 200);
    // Animate container
    setTimeout(function() {
        $('.container').css({
            opacity: '1',
            transform: 'translateY(0)'
        }).css('transition', 'all 1s ease');
    }, 400);
    setTimeout(function() {
        $('h1').css({
            opacity: '1',
            transform: 'scale(1)'
        }).css('transition', 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)');
    }, 800);
    setTimeout(function() {
        $('h2').css({
            opacity: '1',
            transform: 'translateX(0)'
        }).css('transition', 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)');
    }, 800);
    setTimeout(function() {
        $('.subtitle-wrapper').css({
            opacity: '1',
            transform: 'translateX(0)'
        }).css('transition', 'all 1s ease');
    }, 1200);
    // Animate cards sequentially
    $('.paragraph-card').each(function(index) {
        const card = $(this);
        setTimeout(function() {
            card.css({
                opacity: '1',
                transform: 'translateY(0)'
            }).css('transition', 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)');
        }, 1600 + (index * 200));
    });

    // Parallax effect on mouse move
    $(document).mousemove(function(e) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const moveX = (e.pageX - $(window).width() / 2) / 50;
        const moveY = (e.pageY - $(window).height() / 2) / 50;
        $('.subtitle-wrapper img').css({
            transform: `translate(${moveX}px, ${moveY}px) scale(1.05)`
        });
    });
});
