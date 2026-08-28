/**
 * 407 MUSIC - Interactive Web Application Script
 * Brand: @407musica
 */

// ==========================================
// 1. Integrantes Data (The 4 Band Members)
// ==========================================
const membersData = [
    {
        name: "Jay",
        role: "Voz Principal & Frontman",
        badge: "Voz Líder",
        img: "assets/member1.jpg",
        bio: "Voz principal y líder de escena de 407 MUSIC. Con una presencia magnética, potente tesitura y dominio escénico bilingüe (inglés y español), Jay conecta de inmediato con la audiencia interpretando los mayores éxitos del Pop, Rock, Disco, Funk y Música Latina.",
        gear: ["Shure Beta 58A Wireless", "In-Ear Monitors Shure SE215", "Procesador Vocal TC Helicon VoiceLive", "Repertorio Bilingüe (Inglés & Español)"]
    },
    {
        name: "Rica",
        role: "Voz Principal & Co-Frontman",
        badge: "Voz Principal",
        img: "assets/member4.jpg",
        bio: "Segundo en la banda y voz principal. Aporta armonías excepcionales, brillo melódico y dinamismo vocal. Junto a Jay encabeza el formato Dúo Vocal y lidera las líneas melódicas más pegadizas de la banda completa.",
        gear: ["Sennheiser EW-D Wireless Vocal", "In-Ear Monitors KZ Pro", "Procesador Armonizador Vocal", "Guitarra Electroacústica"]
    },
    {
        name: "Cova",
        role: "Guitarra Eléctrica & Solos",
        badge: "Guitarra Eléctrica",
        img: "assets/member2.jpg",
        bio: "Guitarrista versátil y enérgico de 407 MUSIC. Caracterizado por sus solos electrizantes, riffs modernos y una puesta en escena de alto impacto con su guitarra neón, fusionando el rock clásico con el groove funk y el pop bailable.",
        gear: ["Ibanez Steve Vai Signature Neon", "Fender Stratocaster American Ultra", "Line 6 Helix / Quad Cortex Modeler", "Wireless Guitar System Sennheiser"]
    },
    {
        name: "Luismo",
        role: "Percusión (Congas) & Cantante",
        badge: "Percusión & Voz",
        img: "assets/member3.jpg",
        bio: "Percusionista y cantante. Aporta la fuerza bailable y el calor latino con su virtuosismo en el set de congas de madera natural y percusión menor, sumando además su potente voz en coros y canciones estelares del repertorio.",
        gear: ["LP Classic Wood Congas (Quinto & Conga)", "LP Matador Bongo Set", "Shure SM57 / Beta 58A Mics", "Campanas, Güiro & Percusión Menor"]
    }
];

// ==========================================
// 2. Audio Demo Player (Web Audio API Synthesizer & Beats)
// ==========================================
let audioContext = null;
let isAudioPlaying = false;
let audioTimer = null;
let currentSeconds = 0;
const totalDuration = 90; // 1:30 min demo simulation

const playBtn = document.getElementById("playAudioBtn");
const playIcon = document.getElementById("playIcon");
const soundWave = document.getElementById("soundWave");
const trackTime = document.getElementById("trackTime");

// Melody notes in Hz for rich live funk-pop demo
const notes = [261.63, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99];

function initAudioContext() {
    if (!audioContext) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioContext = new AudioContextClass();
    }
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
}

function playSynthesizedChords(time, noteIndex) {
    if (!isAudioPlaying || !audioContext) return;

    try {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();

        const bassFreq = notes[noteIndex % notes.length] / 2;
        const melodyFreq = notes[(noteIndex + 2) % notes.length];

        osc.type = (noteIndex % 2 === 0) ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(melodyFreq, audioContext.currentTime);

        gain.gain.setValueAtTime(0.08, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.35);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start();
        osc.stop(audioContext.currentTime + 0.35);

        // Sub bass kick on 1st & 3rd beat
        if (noteIndex % 2 === 0) {
            const bassOsc = audioContext.createOscillator();
            const bassGain = audioContext.createGain();
            bassOsc.type = 'sine';
            bassOsc.frequency.setValueAtTime(bassFreq, audioContext.currentTime);
            bassGain.gain.setValueAtTime(0.12, audioContext.currentTime);
            bassGain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.25);
            bassOsc.connect(bassGain);
            bassGain.connect(audioContext.destination);
            bassOsc.start();
            bassOsc.stop(audioContext.currentTime + 0.25);
        }
    } catch (e) {
        console.log("Audio play notice:", e);
    }
}

let melodyInterval = null;

function toggleAudioDemo() {
    initAudioContext();
    isAudioPlaying = !isAudioPlaying;

    if (isAudioPlaying) {
        playIcon.classList.remove("fa-play");
        playIcon.classList.add("fa-pause");
        soundWave.classList.add("playing");
        showToast("Reproduciendo Medley Demo en vivo de 407 MUSIC");

        let step = 0;
        melodyInterval = setInterval(() => {
            playSynthesizedChords(audioContext.currentTime, step);
            step = (step + 1) % 16;
        }, 320);

        audioTimer = setInterval(() => {
            currentSeconds++;
            if (currentSeconds > totalDuration) {
                currentSeconds = 0;
            }
            updateTimerDisplay();
        }, 1000);
    } else {
        stopAudioDemo();
    }
}

function stopAudioDemo() {
    isAudioPlaying = false;
    if (playIcon) {
        playIcon.classList.remove("fa-pause");
        playIcon.classList.add("fa-play");
    }
    if (soundWave) {
        soundWave.classList.remove("playing");
    }
    if (melodyInterval) {
        clearInterval(melodyInterval);
        melodyInterval = null;
    }
    if (audioTimer) {
        clearInterval(audioTimer);
        audioTimer = null;
    }
}

function updateTimerDisplay() {
    const mins = Math.floor(currentSeconds / 60);
    const secs = currentSeconds % 60;
    const formattedSecs = secs < 10 ? '0' + secs : secs;
    trackTime.textContent = `${mins}:${formattedSecs} / 1:30`;
}

if (playBtn) {
    playBtn.addEventListener("click", toggleAudioDemo);
}

// ==========================================
// 3. Member Modals
// ==========================================
function openMemberModal(index) {
    const member = membersData[index];
    if (!member) return;

    document.getElementById("modalMemberImg").src = member.img;
    document.getElementById("modalMemberName").textContent = member.name;
    document.getElementById("modalMemberSub").textContent = member.role;
    document.getElementById("modalMemberBadge").textContent = member.badge;
    document.getElementById("modalMemberBio").textContent = member.bio;

    const gearContainer = document.getElementById("modalMemberGear");
    gearContainer.innerHTML = "";
    member.gear.forEach(item => {
        const span = document.createElement("span");
        span.className = "tag-badge";
        span.textContent = item;
        gearContainer.appendChild(span);
    });

    const modal = document.getElementById("memberModal");
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeMemberModal() {
    const modal = document.getElementById("memberModal");
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

function scrollToBookingFromModal() {
    closeMemberModal();
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==========================================
// 3.1. Formatos de Show (Full Band vs Dúo Vocal)
// ==========================================
function switchFormat(type) {
    const tabFullBand = document.getElementById("tabFullBand");
    const tabDuo = document.getElementById("tabDuo");
    const cardFullBand = document.getElementById("formatFullBandCard");
    const cardDuo = document.getElementById("formatDuoCard");

    if (type === 'fullband') {
        tabFullBand.classList.add("active");
        tabDuo.classList.remove("active");
        cardFullBand.style.display = "block";
        cardDuo.style.display = "none";
    } else {
        tabDuo.classList.add("active");
        tabFullBand.classList.remove("active");
        cardDuo.style.display = "block";
        cardFullBand.style.display = "none";
    }
}

function selectFormatForBooking(formatName) {
    const formatSelect = document.getElementById("formatChoice");
    if (formatSelect) {
        for (let i = 0; i < formatSelect.options.length; i++) {
            if (formatSelect.options[i].value.includes(formatName.split(' ')[1])) {
                formatSelect.selectedIndex = i;
                break;
            }
        }
    }

    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
    showToast(`Formato seleccionado: ${formatName}`);
}

// ==========================================
// 4. Booking Form & WhatsApp Integration
// ==========================================
function handleBookingSubmit(e) {
    e.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const format = document.getElementById("formatChoice") ? document.getElementById("formatChoice").value : "407 Full Band";
    const eventType = document.getElementById("eventType").value;
    const eventDate = document.getElementById("eventDate").value;
    const location = document.getElementById("eventLocation").value.trim();
    const guests = document.getElementById("guestCount").value;
    const phone = document.getElementById("clientPhone").value.trim();
    const notes = document.getElementById("eventNotes").value.trim();

    let message = `🎵 *SOLICITUD DE COTIZACIÓN - 407 MUSIC* 🎵\n\n`;
    message += `👤 *Cliente:* ${name}\n`;
    message += `🎤 *Formato Deseado:* ${format}\n`;
    message += `🎉 *Tipo de Evento:* ${eventType}\n`;
    message += `📅 *Fecha:* ${eventDate}\n`;
    message += `📍 *Ubicación/Ciudad:* ${location}\n`;
    message += `👥 *Invitados Estimados:* ${guests}\n`;
    message += `📞 *Teléfono:* ${phone}\n`;
    if (notes) {
        message += `📝 *Detalles Adicionales:* ${notes}\n`;
    }
    message += `\n✨ *Enviado desde la Web App Oficial @407musica*`;

    const encodedMessage = encodeURIComponent(message);
    // WhatsApp URL (Opens conversation with message pre-populated)
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    showToast("¡Redirigiendo a WhatsApp con los datos de tu evento!");
}

function copyBookingDetails() {
    const name = document.getElementById("clientName").value.trim() || "(No especificado)";
    const format = document.getElementById("formatChoice") ? document.getElementById("formatChoice").value : "407 Full Band";
    const eventType = document.getElementById("eventType").value || "(No especificado)";
    const eventDate = document.getElementById("eventDate").value || "(No especificada)";
    const location = document.getElementById("eventLocation").value.trim() || "(No especificada)";
    const guests = document.getElementById("guestCount").value;
    const phone = document.getElementById("clientPhone").value.trim() || "(No especificado)";
    const notes = document.getElementById("eventNotes").value.trim();

    let text = `407 MUSIC - Cotización\nCliente: ${name}\nFormato: ${format}\nEvento: ${eventType}\nFecha: ${eventDate}\nLugar: ${location}\nInvitados: ${guests}\nTel: ${phone}`;
    if (notes) text += `\nNotas: ${notes}`;

    navigator.clipboard.writeText(text).then(() => {
        showToast("Datos de cotización copiados al portapapeles");
    }).catch(() => {
        showToast("No se pudo copiar automáticamente");
    });
}

// ==========================================
// 5. vCard (.vcf) Digital Contact Card Generator
// ==========================================
function downloadVCard() {
    const vCardData = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "N:MUSIC;407;;;",
        "FN:407 MUSIC Live Band",
        "ORG:407 MUSIC",
        "TITLE:Banda en Vivo & Entretenimiento para Eventos",
        "NOTE:Banda de 4 piezas en vivo para bodas, eventos corporativos y celebraciones privadas. Instagram: @407musica",
        "URL:https://instagram.com/407musica",
        "EMAIL;TYPE=INTERNET,WORK:booking@407music.com",
        "X-SOCIALPROFILE;type=instagram:https://instagram.com/407musica",
        "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([vCardData], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "407_MUSIC_Contacto.vcf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast("Contacto descargado. Ábrelo para guardarlo en tu agenda.");
}

const saveContactBtn = document.getElementById("saveContactBtn");
if (saveContactBtn) {
    saveContactBtn.addEventListener("click", downloadVCard);
}

// ==========================================
// 6. QR Code Generation & Web Share
// ==========================================
function generateDynamicQrSvg() {
    // Generate clean SVG visual QR representation
    const qrContainer = document.getElementById("qrContainer");
    if (!qrContainer) return;

    // Responsive high contrast SVG QR
    qrContainer.innerHTML = `
        <svg viewBox="0 0 200 200" width="100%" height="100%" style="display:block;">
            <rect width="200" height="200" fill="#ffffff"/>
            <!-- Corner Finder 1 (Top Left) -->
            <rect x="20" y="20" width="50" height="50" fill="#090a0f" rx="6"/>
            <rect x="28" y="28" width="34" height="34" fill="#ffffff" rx="4"/>
            <rect x="36" y="36" width="18" height="18" fill="#f59e0b" rx="2"/>
            
            <!-- Corner Finder 2 (Top Right) -->
            <rect x="130" y="20" width="50" height="50" fill="#090a0f" rx="6"/>
            <rect x="138" y="28" width="34" height="34" fill="#ffffff" rx="4"/>
            <rect x="146" y="36" width="18" height="18" fill="#f59e0b" rx="2"/>
            
            <!-- Corner Finder 3 (Bottom Left) -->
            <rect x="20" y="130" width="50" height="50" fill="#090a0f" rx="6"/>
            <rect x="28" y="138" width="34" height="34" fill="#ffffff" rx="4"/>
            <rect x="36" y="146" width="18" height="18" fill="#f59e0b" rx="2"/>
            
            <!-- Data Grid Modules -->
            <rect x="80" y="20" width="10" height="20" fill="#090a0f" rx="2"/>
            <rect x="100" y="20" width="15" height="10" fill="#090a0f" rx="2"/>
            <rect x="85" y="50" width="30" height="10" fill="#090a0f" rx="2"/>
            <rect x="80" y="70" width="40" height="15" fill="#f59e0b" rx="3"/>
            <rect x="20" y="80" width="20" height="15" fill="#090a0f" rx="2"/>
            <rect x="50" y="80" width="15" height="30" fill="#090a0f" rx="2"/>
            <rect x="130" y="80" width="50" height="15" fill="#090a0f" rx="2"/>
            <rect x="150" y="105" width="30" height="20" fill="#090a0f" rx="2"/>
            <rect x="80" y="95" width="20" height="40" fill="#090a0f" rx="2"/>
            <rect x="110" y="105" width="25" height="25" fill="#090a0f" rx="2"/>
            <rect x="80" y="145" width="45" height="15" fill="#090a0f" rx="2"/>
            <rect x="140" y="140" width="20" height="40" fill="#f59e0b" rx="2"/>
            <rect x="170" y="150" width="10" height="30" fill="#090a0f" rx="2"/>
            <rect x="80" y="170" width="40" height="10" fill="#090a0f" rx="2"/>
            
            <!-- Center Brand Logo -->
            <rect x="85" y="85" width="30" height="30" fill="#090a0f" rx="6"/>
            <text x="100" y="104" fill="#f59e0b" font-family="'Outfit', sans-serif" font-weight="900" font-size="12" text-anchor="middle">407</text>
        </svg>
    `;
}

function openQrModal() {
    generateDynamicQrSvg();
    const modal = document.getElementById("qrModal");
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeQrModal() {
    const modal = document.getElementById("qrModal");
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

function copyCurrentLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        const btnText = document.getElementById("copyLinkBtnText");
        if (btnText) btnText.textContent = "¡Copiado!";
        showToast("Enlace de 407 MUSIC copiado");
        setTimeout(() => {
            if (btnText) btnText.textContent = "Copiar Link";
        }, 2500);
    });
}

function shareViaNavigator() {
    if (navigator.share) {
        navigator.share({
            title: "407 MUSIC | Live Band & Experiencia Musical",
            text: "Conoce a 407 MUSIC (@407musica), cotiza tu evento o realiza tus pagos por QuickBooks.",
            url: window.location.href
        }).catch(() => {});
    } else {
        copyCurrentLink();
    }
}

// ==========================================
// 7. QuickBooks Modal Info
// ==========================================
function openQbInfoModal() {
    const modal = document.getElementById("qbModal");
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeQbInfoModal() {
    const modal = document.getElementById("qbModal");
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

// Close Modal when clicking outside the card
function closeModalOnOverlay(e, modalId) {
    if (e.target.id === modalId) {
        document.getElementById(modalId).classList.remove("active");
        document.body.style.overflow = "";
    }
}

// ==========================================
// 8. Toast Helper
// ==========================================
let toastTimeout = null;
function showToast(message) {
    const toast = document.getElementById("toastMessage");
    const toastText = document.getElementById("toastText");
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.classList.add("show");

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 3200);
}

// ==========================================
// 10. Expose to Window & Direct Event Listeners
// ==========================================
window.switchFormat = switchFormat;
window.selectFormatForBooking = selectFormatForBooking;
window.openMemberModal = openMemberModal;
window.closeMemberModal = closeMemberModal;
window.scrollToBookingFromModal = scrollToBookingFromModal;
window.handleBookingSubmit = handleBookingSubmit;
window.copyBookingDetails = copyBookingDetails;
window.openQrModal = openQrModal;
window.closeQrModal = closeQrModal;
window.copyCurrentLink = copyCurrentLink;
window.shareViaNavigator = shareViaNavigator;
window.openQbInfoModal = openQbInfoModal;
window.closeQbInfoModal = closeQbInfoModal;
window.closeModalOnOverlay = closeModalOnOverlay;

document.addEventListener("DOMContentLoaded", () => {
    // Current Year update
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Header Share Button
    const shareBtn = document.getElementById("shareBtn");
    if (shareBtn) {
        shareBtn.addEventListener("click", shareViaNavigator);
    }

    // Header QR Button
    const qrBtn = document.getElementById("qrBtn");
    if (qrBtn) {
        qrBtn.addEventListener("click", openQrModal);
    }

    // Format Switcher Tab Listeners
    const tabFullBand = document.getElementById("tabFullBand");
    const tabDuo = document.getElementById("tabDuo");
    if (tabFullBand) {
        tabFullBand.addEventListener("click", () => switchFormat('fullband'));
    }
    if (tabDuo) {
        tabDuo.addEventListener("click", () => switchFormat('duo'));
    }

    // Keyboard ESC to close modals
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeMemberModal();
            closeQrModal();
            closeQbInfoModal();
        }
    });
});

