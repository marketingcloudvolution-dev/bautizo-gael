(() => {
  const guests = {
  "teresita": {
    "nombre": "Teresita Borja",
    "adultos": 1,
    "ninos": 0
  },
  "flia-pino": {
    "nombre": "Sr. Pablo Pino y esposa",
    "adultos": 2,
    "ninos": 0
  },
  "andres-pino": {
    "nombre": "Sr. Andrés Pino y familia",
    "adultos": 2,
    "ninos": 1
  },
  "michel-pino": {
    "nombre": "Sr. Michael Pino y esposa",
    "adultos": 2,
    "ninos": 0
  },
  "karen-pino": {
    "nombre": "Srta. Karen Pino y familia",
    "adultos": 1,
    "ninos": 1
  },
  "flia-ulloa": {
    "nombre": "Sr. Mario Ulloa y familia",
    "adultos": 4,
    "ninos": 0
  },
  "mario-ulloa": {
    "nombre": "Sr. Mario Alejandro Ulloa y esposa",
    "adultos": 2,
    "ninos": 0
  },
  "gabriel-vergara": {
    "nombre": "Sr. Gabriel Vergara y familia",
    "adultos": 3,
    "ninos": 0
  },
  "flia-hidrovo": {
    "nombre": "Sr. Giovanny Hidrovo y familia",
    "adultos": 2,
    "ninos": 1
  },
  "flia-herrera": {
    "nombre": "Sr. Miguel Herrera y familia",
    "adultos": 2,
    "ninos": 1
  },
  "veronica-vergara": {
    "nombre": "Srta. Verónica Vergara y familia",
    "adultos": 3,
    "ninos": 0
  },
  "amparo-vasconez": {
    "nombre": "Sra. Amparo Vásconez y familia",
    "adultos": 2,
    "ninos": 0
  },
  "daniel-vasconez": {
    "nombre": "Sr. Daniel Vásconez y familia",
    "adultos": 4,
    "ninos": 0
  },
  "flia-cabezas": {
    "nombre": "Sr. Sebastián Cabezas y familia",
    "adultos": 2,
    "ninos": 1
  },
  "christian-pazmino": {
    "nombre": "Sr. Christian Pazmiño y familia",
    "adultos": 2,
    "ninos": 2
  },
  "anita": {
    "nombre": "Sra. Anita y familia",
    "adultos": 3,
    "ninos": 1
  },
  "carmen-briones": {
    "nombre": "Srta. Carmen Briones y familia",
    "adultos": 1,
    "ninos": 1
  },
  "alex-romina": {
    "nombre": "Sr. Alex y Romina",
    "adultos": 1,
    "ninos": 0
  },
  "invitacion": {
    "nombre": "Invitado especial",
    "adultos": 1,
    "ninos": 0
  }
};
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  const code = (pathParts.length ? decodeURIComponent(pathParts[pathParts.length-1]) : "invitacion").toLowerCase();
  const guest = guests[code] || guests.invitacion;
  const plural = (n,one,many) => n + " " + (n===1 ? one : many);
  const people = plural(guest.adultos,"adulto","adultos") + (guest.ninos ? " + " + plural(guest.ninos,"niño","niños") : "");
  const nameEl = document.getElementById("guestName");
  const passesEl = document.getElementById("passCount");
  if(nameEl) nameEl.textContent = guest.nombre;
  if(passesEl) passesEl.textContent = people;
  const phone = "593960186114";
  const message = "Hola, soy " + guest.nombre + ". Sí, asistiré al bautizo de Gael. Número de personas: " + people + ". Confirmo mi asistencia.";
  const button = document.getElementById("rsvpButton");
  if(button) button.href = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  const target = new Date("2026-12-12T17:00:00-05:00").getTime();
  const countdown = document.getElementById("countdown");
  const updateCountdown = () => {
    if(!countdown) return;
    const distance = target - Date.now();
    if(distance <= 0){countdown.textContent="¡Hoy celebramos el bautizo de Gael!";return;}
    const days=Math.floor(distance/86400000), hours=Math.floor(distance%86400000/3600000), minutes=Math.floor(distance%3600000/60000);
    countdown.innerHTML='<span><b>'+days+'</b><small>DÍAS</small></span><i></i><span><b>'+hours+'</b><small>HORAS</small></span><i></i><span><b>'+minutes+'</b><small>MINUTOS</small></span>';
  };
  updateCountdown(); if(countdown) window.setInterval(updateCountdown,60000);
})();