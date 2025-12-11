const slider = document.querySelector('.news-slider');

let isDown = false;
let startX;
let scrollLeft;

// =======================================================
// EGÉR ESEMÉNYEK
// =======================================================

// Egér lenyomása (MouseDown)
slider.addEventListener('mousedown', e => {
    isDown = true;
    // E.pageX: kurzor pozíció a dokumentum széléhez képest
    // slider.offsetLeft: az elem távolsága a dokumentum bal szélétől
    startX = e.pageX - slider.offsetLeft; 
    scrollLeft = slider.scrollLeft; // Az aktuális görgetési pozíció mentése
    slider.style.cursor = 'grabbing'; // Vizualis visszajelzés
});

// Egér elhagyása (MouseLeave) és Egér elengedése (MouseUp)
slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.style.cursor = 'grab';
});
slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.style.cursor = 'grab';
});

// Egér mozgása (MouseMove)
slider.addEventListener('mousemove', e => {
    if(!isDown) return;
    e.preventDefault();
    
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2; // Gyorsított görgetés
    slider.scrollLeft = scrollLeft - walk;
});

// =======================================================
// ÉRINTÉS ESEMÉNYEK (MOBIL TÁMOGATÁS)
// =======================================================

// TouchStart - Érintés megkezdése
slider.addEventListener('touchstart', e => {
    isDown = true;
    // Az érintés pozíciója az első érintés alapján
    startX = e.touches[0].pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
}, { passive: true }); // Passzív eseményfigyelő a jobb teljesítmény érdekében

// TouchEnd - Érintés befejezése
slider.addEventListener('touchend', () => {
    isDown = false;
});

// TouchMove - Érintés mozgatása
slider.addEventListener('touchmove', e => {
    if(!isDown) return;
    // Mivel a 'passive: true' a 'touchstart'-nál van, itt nem kell e.preventDefault()
    
    const x = e.touches[0].pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
}, { passive: true });