const audio = document.getElementById('bg-music');
const icon = document.getElementById('playButton');

function togglePlay() {
    if (audio.paused) {
        audio.play();
        icon.src = 'files/pause.svg';
        icon.style.height = '30px';
        icon.style.paddingRight = '0px';
    } else {
        audio.pause();
        icon.src = 'files/play.svg'
        icon.style.height = '22px';
        icon.style.paddingRight = '4px';
    }
}

audio.addEventListener('pause', () => icon.src = 'files/play.svg');
audio.addEventListener('play', () => icon.src = 'files/pause.svg');