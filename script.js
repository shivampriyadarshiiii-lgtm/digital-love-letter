// Function to navigate to the next slide
function nextSlide(currentSlide) {
    // Hide current slide
    document.getElementById('slide' + currentSlide).classList.remove('active');
    
    // Show next slide
    const nextSlideNum = currentSlide + 1;
    if (nextSlideNum <= 11) {  // Updated to 11 since we now have 11 slides
        document.getElementById('slide' + nextSlideNum).classList.add('active');
        
        // Trigger confetti on the final slide
        if (nextSlideNum === 11) {
            setTimeout(triggerConfetti, 500);
        }
    }
}

// Function to go to a specific slide
function goToSlide(slideNum) {
    // Hide all slides
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Show the target slide
    document.getElementById('slide' + slideNum).classList.add('active');
    
    // Trigger confetti on the final slide
    if (slideNum === 11) {
        setTimeout(triggerConfetti, 500);
    }
}

// Function to restart the entire experience
function restartExperience() {
    // Hide all slides
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Show the first slide
    document.getElementById('slide1').classList.add('active');
    
    // Reset any playing songs
    const audio = document.getElementById('song-player');
    if (audio) {
        audio.pause();
        audio.remove();
    }
    
    // Reset any flipped notes
    const flippedNotes = document.querySelectorAll('.note.flipped');
    flippedNotes.forEach(note => {
        note.classList.remove('flipped');
    });
    
    // Reset any playing cassettes
    const playingCassettes = document.querySelectorAll('.cassette.playing');
    playingCassettes.forEach(cassette => {
        cassette.classList.remove('playing');
    });
}

// Function to open the envelope
function openEnvelope() {
    const envelope = document.querySelector('.envelope');
    envelope.style.opacity = '0';
    envelope.style.transform = 'translateY(-50px)';
    
    setTimeout(() => {
        envelope.innerHTML = '❤️';
        envelope.style.opacity = '1';
        envelope.style.transform = 'translateY(0)';
    }, 500);
}

// Function to flip the notes
function flipNote(noteElement) {
    noteElement.classList.toggle('flipped');
}

// Function to trigger confetti
function triggerConfetti() {
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
}

// Add functionality for playing songs
document.addEventListener('DOMContentLoaded', function() {
    // Audio URLs - replace these with actual song URLs
    const songs = {
        'Zara Zara': {
            title: 'Zara Zara',
            description: 'Basically my heart.',
            audioUrl: 'https://dl.dropbox.com/scl/fi/lj67wsoa4l2p1dvw05rby/Zara-Zara-New-2021-Hindi-Ringtone-Mp3-Ringtone.mp3?rlkey=wwcfj48s2axsgdywosukoqrsm&st=eiscksxw&raw=1' // Your song
        },
        'Sahiba': {
            title: 'Sahiba',
            description: 'I\'d still choose you.',
            audioUrl: 'https://dl.dropbox.com/scl/fi/uelo0zl2odi9l27idgpji/Sahiba-Tu-Hi-Mera-Aaina-Hatho-Me-Bhi-Mere-Haan-Tera-Hi-Naseeb-Aata-Hai-Ringtone-MobCup.Com.Co.mp3?rlkey=7loff2tijh51jqae1cx6w06y2&st=h96ry5on&raw=1' // Your song
        },
        'Dil Ka Jo Haal Hai': {
            title: 'Dil Ka Jo Haal Hai',
            description: 'A song that captures my feelings.',
            audioUrl: 'https://dl.dropbox.com/scl/fi/6c6usqt7lqp1k1lel4lfr/Dil-Ka-Jo-Haal-Hai-Ringtone-1-Ringtonedkhr.com.mp3?rlkey=6gcw1yflufd3arvjl6uq14j18&st=gfnajnuv&raw=1' // Your song
        }
    };

    // Add click event to each cassette
    const cassettes = document.querySelectorAll('.cassette');
    cassettes.forEach(cassette => {
        // Track if the song is currently playing for this specific cassette
        let isPlaying = false;
        let currentAudio = null;
        
        // Single click to play
        cassette.addEventListener('click', function() {
            const songTitle = this.querySelector('h4').textContent;
            const song = songs[songTitle];
            
            if (song) {
                // Remove any existing audio players
                const existingPlayer = document.getElementById('song-player');
                if (existingPlayer) {
                    existingPlayer.remove();
                }
                
                // Create an audio element with no controls
                const audio = document.createElement('audio');
                audio.id = 'song-player';
                audio.src = song.audioUrl;
                audio.autoplay = true;
                audio.controls = false;
                audio.style.display = 'none'; // Hide the player
                
                // Add the audio element to the cassette
                this.appendChild(audio);
                
                // Store reference to current audio
                currentAudio = audio;
                
                // Try to play the audio
                audio.play().then(() => {
                    // Successfully started playing
                    this.classList.add('playing');
                    isPlaying = true;
                }).catch(e => {
                    console.log('Autoplay prevented or playback failed:', e);
                    
                    // Remove the hidden audio element
                    audio.remove();
                    
                    // Show controls as fallback if autoplay is blocked
                    const fallbackAudio = document.createElement('audio');
                    fallbackAudio.id = 'song-player';
                    fallbackAudio.src = song.audioUrl;
                    fallbackAudio.controls = true;
                    
                    // Style the fallback audio player to match the theme
                    fallbackAudio.style.width = '100%';
                    fallbackAudio.style.marginTop = '15px';
                    fallbackAudio.style.borderRadius = '10px';
                    fallbackAudio.style.border = '2px solid #FFB7B2';
                    
                    // Add the fallback audio player to the cassette
                    this.appendChild(fallbackAudio);
                    
                    // Store reference to current audio
                    currentAudio = fallbackAudio;
                    
                    this.classList.add('playing');
                    isPlaying = true;
                });
            }
        });
        
        // Double click to pause
        cassette.addEventListener('dblclick', function(e) {
            e.preventDefault(); // Prevent default double-click behavior
            
            if (currentAudio && isPlaying) {
                currentAudio.pause();
                this.classList.remove('playing');
                isPlaying = false;
            } else if (currentAudio && !isPlaying) {
                currentAudio.play();
                this.classList.add('playing');
                isPlaying = true;
            }
        });
    });
});