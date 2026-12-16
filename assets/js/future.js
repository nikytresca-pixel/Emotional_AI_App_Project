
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
            transform: 'translateY(0)'
        }).css('transition', 'all 1s ease');
    }, 400);
    setTimeout(function() {
        $('.section').css({
            opacity: '1',
            transform: 'scale(1)'
        }).css('transition', 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)');
    }, 800);

    // Parallax effect
    $(window).scroll(function() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const scrolled = $(window).scrollTop();
        $('#neuralBg').css('transform', 'translateY(' + (scrolled * 0.3) + 'px)');
    });
});
