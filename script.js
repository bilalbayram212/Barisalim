document.addEventListener('DOMContentLoaded', function() {
    const evetButonu = document.getElementById('evetButonu');
    const hayirButonu = document.getElementById('hayirButonu');
    const sonucMesaji = document.getElementById('sonucMesaji');

    let evetBoyut = 1; // Evet butonunun başlangıç boyutu (CSS'teki 1.2em'den yola çıkarak)
    let hayirBoyut = 1; // Hayır butonunun başlangıç boyutu

    // Hayır butonuna tıklandığında
    hayirButonu.onclick = function() {
        if (hayirBoyut > 0.3) { // Hayır butonu çok küçülmeden önce
            evetBoyut += 0.3; // Evet butonunu büyüt
            hayirBoyut -= 0.2; // Hayır butonunu küçült

            evetButonu.style.transform = `scale(${evetBoyut})`;
            hayirButonu.style.transform = `scale(${hayirBoyut})`;

            // Hayır butonunun metnini de küçültelim
            hayirButonu.style.fontSize = `${1.2 * hayirBoyut}em`;

            sonucMesaji.textContent = "Lütfen bir kez daha düşün...";
        } else {
            // Hayır butonu çok küçüldüğünde veya kaybolduğunda
            hayirButonu.style.display = 'none'; // Hayır butonunu tamamen gizle
            evetBoyut = 2; // Evet butonunu iyice büyüt
            evetButonu.style.transform = `scale(${evetBoyut})`;
            sonucMesaji.textContent = "Sadece Evet seçeneği kaldı... :)";
        }
    };

    // Evet butonuna tıklandığında
    evetButonu.onclick = function() {
        evetButonu.style.transform = 'scale(1.5)'; // Biraz daha büyüt
        evetButonu.style.backgroundColor = '#28a745'; // Rengini değiştir
        hayirButonu.style.display = 'none'; // Hayır butonunu gizle
        sonucMesaji.innerHTML = "YAŞASIN! Seni çok seviyorum! ❤️❤️❤️";
        sonucMesaji.style.color = '#28a745'; // Yeşil mesaj
    };
});
