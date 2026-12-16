
$(document).ready(function() {
    // Create neural network animation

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
            transform: 'scale(1)'
        }).css('transition', 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)');
    }, 400);
    setTimeout(function() {
        $('.section').css({
            opacity: '1',
            transform: 'translateX(0)'
        }).css('transition', 'all 1s ease');
    }, 800);
    // Animate cards sequentially
    $('.section h2').each(function(index) {
        const card = $(this);
        setTimeout(function() {
            card.css({
                opacity: '1',
                transform: 'translateY(0)'
            }).css('transition', 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)');
        }, 1200 + (index * 200));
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
