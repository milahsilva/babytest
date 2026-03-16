// ===== Troca automática de tema =====
const themes = [
  {
    c1: getComputedStyle(document.documentElement).getPropertyValue("--rosa1"),
    c2: getComputedStyle(document.documentElement).getPropertyValue("--rosa2"),
  },
  {
    c1: getComputedStyle(document.documentElement).getPropertyValue("--azul1"),
    c2: getComputedStyle(document.documentElement).getPropertyValue("--azul2"),
  },
  {
    c1: getComputedStyle(document.documentElement).getPropertyValue("--verde1"),
    c2: getComputedStyle(document.documentElement).getPropertyValue("--verde2"),
  },
  {
    c1: getComputedStyle(document.documentElement).getPropertyValue(
      "--dourado1",
    ),
    c2: getComputedStyle(document.documentElement).getPropertyValue(
      "--dourado2",
    ),
  },
];
let themeIndex = 0;
let themeInterval = null;

function applyTheme(index) {
  const root = document.documentElement;
  root.style.setProperty("--cor1", themes[index].c1);
  root.style.setProperty("--cor2", themes[index].c2);
}

document.getElementById("themeBtn").onclick = () => {
  if (themeInterval) {
    clearInterval(themeInterval);
    themeInterval = null;
    return;
  }
  applyTheme(themeIndex);
  themeInterval = setInterval(() => {
    themeIndex = (themeIndex + 1) % themes.length;
    applyTheme(themeIndex);
  }, 4000);
};

// ===== Modo escuro =====
document.getElementById("darkBtn").onclick = () => {
  document.body.classList.toggle("dark");
};

// ===== Multilíngue =====
const translations = {
  pt: {
    nav_home: "Início",
    nav_services: "Serviços",
    nav_schedule: "Agendamento",
    nav_testimonials: "Depoimentos",
    title: "Serviços de Babá",
    subtitle: "Cuidado, segurança e amor para o seu bebê",
    about_title: "Sobre mim",
    about_text:
      "Sou uma babá iniciante, mas já tenho experiência cuidando da bebê da minha vizinha. Enquanto a mãe saía, eu ficava responsável, garantindo segurança e atenção enquanto a bebê dormia. Sou paciente, responsável e carinhosa.",
    price_title: "Preço por hora",
    price_value: "120 NOK por hora",
    services_title: "O que eu ofereço",
    icon_safe: "Cuidado seguro",
    icon_feeding: "Ajuda na alimentação",
    icon_play: "Momento de brincar",
    table_service: "Serviço",
    table_description: "Descrição",
    service_monitor: "Vigiar o bebê enquanto dorme ou brinca com segurança.",
    service_clean: "Manter a área do bebê organizada e limpa.",
    service_feed: "Ajudar com mamadeiras ou refeições simples, se necessário.",
    service_play: "Atividades interativas e seguras para estimulação.",
    schedule_title: "Agende um horário",
    schedule_text:
      "Escolha uma data e horário e envie uma mensagem. Responderei o mais rápido possível.",
    schedule_name: "Nome:",
    schedule_email: "Email:",
    schedule_date: "Data:",
    schedule_time: "Horário:",
    schedule_message: "Mensagem:",
    schedule_button: "Enviar pedido",
    testimonials_title: "Depoimentos de clientes",
    test1: "“Ela é muito responsável e doce. Meu bebê adorou!” — Emily R.",
    test2: "“Ótima comunicação e muita paciência. Recomendo muito.” — Sarah M.",
    test3:
      "“Confiável e carinhosa. Fiquei tranquila deixando meu bebê com ela.” — Anna L.",
    back_top: "Voltar ao topo",
  },
  en: {
    nav_home: "Home",
    nav_services: "Services",
    nav_schedule: "Schedule",
    nav_testimonials: "Testimonials",
    title: "Babysitting Services",
    subtitle: "Care, safety and love for your little one",
    about_title: "About Me",
    about_text:
      "I am a beginner babysitter, but I already have experience taking care of my neighbor’s baby. While the mother was out, I stayed responsible, ensuring safety and attention while the baby slept. I am patient, responsible and caring.",
    price_title: "Price per hour",
    price_value: "120 NOK per hour",
    services_title: "What I Offer",
    icon_safe: "Safe Care",
    icon_feeding: "Feeding Help",
    icon_play: "Playtime",
    table_service: "Service",
    table_description: "Description",
    service_monitor: "Watching the baby while sleeping or playing safely.",
    service_clean: "Keeping the baby’s area tidy and organized.",
    service_feed: "Helping with bottles or simple meals if needed.",
    service_play: "Interactive and safe activities for stimulation.",
    schedule_title: "Schedule an Appointment",
    schedule_text:
      "Choose a date and time and send me a message. I will confirm as soon as possible.",
    schedule_name: "Name:",
    schedule_email: "Email:",
    schedule_date: "Date:",
    schedule_time: "Time:",
    schedule_message: "Message:",
    schedule_button: "Send Request",
    testimonials_title: "Client Testimonials",
    test1: "“She is very responsible and sweet. My baby loved her!” — Emily R.",
    test2:
      "“Great communication and very patient. Highly recommended.” — Sarah M.",
    test3:
      "“Trustworthy and caring. I felt safe leaving my baby with her.” — Anna L.",
    back_top: "Back to top",
  },
  no: {
    nav_home: "Hjem",
    nav_services: "Tjenester",
    nav_schedule: "Bestilling",
    nav_testimonials: "Anmeldelser",
    title: "Barnevakt-tjenester",
    subtitle: "Omsorg, trygghet og kjærlighet for barnet ditt",
    about_title: "Om meg",
    about_text:
      "Jeg er en ny barnevakt, men jeg har allerede erfaring med å passe naboens baby. Mens moren var borte, hadde jeg ansvaret og sørget for trygghet og oppmerksomhet mens babyen sov. Jeg er tålmodig, ansvarlig og omsorgsfull.",
    price_title: "Pris per time",
    price_value: "120 NOK per time",
    services_title: "Hva jeg tilbyr",
    icon_safe: "Trygg omsorg",
    icon_feeding: "Hjelp med mating",
    icon_play: "Leketid",
    table_service: "Tjeneste",
    table_description: "Beskrivelse",
    service_monitor: "Passer på babyen mens den sover eller leker trygt.",
    service_clean: "Holder babyens område ryddig og organisert.",
    service_feed: "Hjelper med flasker eller enkle måltider ved behov.",
    service_play: "Interaktive og trygge aktiviteter for stimulering.",
    schedule_title: "Bestill en time",
    schedule_text:
      "Velg dato og tidspunkt og send meg en melding. Jeg bekrefter så snart som mulig.",
    schedule_name: "Navn:",
    schedule_email: "E-post:",
    schedule_date: "Dato:",
    schedule_time: "Tid:",
    schedule_message: "Melding:",
    schedule_button: "Send forespørsel",
    testimonials_title: "Kundeanmeldelser",
    test1:
      "«Hun er veldig ansvarlig og snill. Babyen min elsket henne!» — Emily R.",
    test2: "«God kommunikasjon og veldig tålmodig. Anbefales!» — Sarah M.",
    test3:
      "«Pålitelig og omsorgsfull. Jeg følte meg trygg da hun passet babyen min.» — Anna L.",
    back_top: "Til toppen",
  },
};

function setLanguage(lang) {
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

document.querySelectorAll(".langBtn").forEach((btn) => {
  btn.onclick = () => setLanguage(btn.dataset.lang);
});

setLanguage("en"); // padrão

// ===== Envio de agendamento (mailto) =====
function sendSchedule() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const msg = document.getElementById("message").value;

  const subject = encodeURIComponent("Babysitting Schedule Request");
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nDate: ${date}\nTime: ${time}\nMessage: ${msg}`,
  );

  window.location.href = `mailto:SEUEMAILAQUI@gmail.com?subject=${subject}&body=${body}`;
  return false;
}

// ===== Voltar ao topo =====
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== Animações GSAP =====
window.onload = () => {
  gsap.from("header .logo", { y: -40, opacity: 0, duration: 1 });
  gsap.from("header h1", { y: 20, opacity: 0, duration: 1, delay: 0.2 });
  gsap.from(".container", { y: 40, opacity: 0, duration: 1, delay: 0.4 });
  gsap.from(".icon-box", {
    scale: 0.8,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    delay: 0.8,
  });
};
