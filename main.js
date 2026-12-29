(() => {
  "use strict";

  const COPY = {
    es: {
      "nav.cta": "Descargar",
      "hero.lineA": "La fuerza no se improvisa.",
      "hero.lineB": "Se arma.",
      "hero.cta": "Descargar en App Store",
      "hero.secondary": "Ver la arquitectura",
      "hero.free": "Gratis · Descarga y entrena.",

      "name.title": "Armado. Equipado. Fortificado.",
      "name.latin": "armātus — del latín: armado, equipado, fortificado",
      "name.body":
        "ARMATUS es arquitectura de entrenamiento. Plan con dirección. Sesión con dosis. Técnica con estándar. Memoria que decide la siguiente carga.",
      "why.title": "Para atletas que no aceptan consejos genéricos.",
      "why.body":
        "Fuerza, hipertrofia y resistencia estructurada en el mismo sistema. ARMATUS toma en cuenta tu carga total — gym y deporte — para ayudarte a progresar de forma sostenible.",

      "pos.tag": "Principio",
      "pos.title": "Arquitectura. No listas.",
      "pos.lead":
        "Un protocolo cerrado: te calibra, arma la semana, dosifica el día, registra con precisión y regenera con evidencia.",
      "pos.badLabel": "Ruido genérico",
      "pos.bad":
        "Rutinas sueltas. Cero mapa de overload. El running no cuenta. La fatiga se ignora hasta que duele.",
      "pos.goodLabel": "ARMATUS",
      "pos.good":
        "Perfil profundo. Semana con lógica. Readiness antes de cargar. Tracker con estándar técnico. Journey que alimenta el siguiente ciclo. ES / EN.",

      "crit.tag": "Criterio",
      "crit.title": "Personalizada no es un adjetivo. Es un cálculo.",
      "crit.lead":
        "Dos atletas parecidos no reciben el mismo calendario ni los mismos lifts. El modelo se elige por tu objetivo. La dosis, por tu evidencia. El split puede repetirse; la alineación, no.",
      "crit.k1": "Especificidad",
      "crit.k2": "Overload",
      "crit.k3": "Recuperación",
      "crit.k4": "Volumen",
      "crit.k5": "RPE / RIR",
      "crit.k6": "Individualización",
      "crit.inTitle": "Qué entra al cálculo",
      "crit.inLead":
        "Personalizada no es poner tu nombre en un PPL. Es usar todos los datos que das — y volver a armar la semana cuando esos datos cambian.",
      "crit.i1t": "Objetivo y plazo",
      "crit.i1b":
        "Hipertrofia, fuerza, pérdida de grasa, evento o deporte en temporada. Un plazo cercano busca el pico; uno lejano construye base. El modelo no se copia de un ejemplo.",
      "crit.i2t": "Calendario y equipo",
      "crit.i2b":
        "Días, duración, ventanas reales, two-a-days, viajes. Solo lifts que puedes ejecutar con lo que tienes — sin máquinas inventadas.",
      "crit.i3t": "Cuerpo y vetos",
      "crit.i3b":
        "Lesiones, ejercicios a evitar, estilo, disgustos. El ego no manda. El protocolo trabaja dentro de tus límites.",
      "crit.i4t": "Capacidad de vida",
      "crit.i4b":
        "Sueño, estrés, nivel y años de práctica. Primero el techo. Después la carga.",
      "crit.i5t": "Memoria y deporte",
      "crit.i5b":
        "Logs, PRs, check-in del día (energía, tiempo, lugar) y carrera, bici o natación. La fatiga externa cuenta. La semana siguiente no empieza en cero.",
      "crit.scTitle": "En qué se basa",
      "crit.scLead":
        "Se inspira en principios de práctica común en entrenamiento de fuerza: especificidad, sobrecarga progresiva, recuperación e individualización. Creatividad con criterios — no novedad al azar.",
      "crit.s1t": "Especificidad",
      "crit.s1b":
        "El estímulo se elige por el objetivo. Fuerza privilegia compuestos y recuperación. Hipertrofia dosifica series duras por músculo. Un evento arma la semana alrededor de esa prueba.",
      "crit.s2t": "Sobrecarga progresiva",
      "crit.s2b":
        "Se quedan como máximo uno o dos compuestos para overload. El resto rota ángulo, implemento o énfasis A vs B. La semana nueva sube carga, reps o densidad solo si los logs lo justifican.",
      "crit.s3t": "Recuperación 48–72 h",
      "crit.s3b":
        "Sesiones duras del mismo músculo se espacian. El deporte externo entra como fatiga real. El rest también se programa — no es un hueco vacío.",
      "crit.s4t": "Volumen MEV → MAV",
      "crit.s4b":
        "Del mínimo efectivo al máximo adaptable. Principiantes practican más con menos series duras. Avanzados dosifican más cuando recuperan. Nunca se dispara volumen e intensidad a la vez.",
      "crit.s5t": "RPE / RIR y deload",
      "crit.s5b":
        "Última serie de compuestos alrededor de RPE 7–8. El fallo no es el estándar. Si se apilan sueño corto, estrés o dolor articular, el volumen baja ~40–50% antes de volver a empujar.",

      "loop.tag": "Protocolo",
      "loop.title": "Un ciclo cerrado. Cada vuelta, más preciso.",
      "loop.lead":
        "Calibrar → planear → adaptar → ejecutar → evolucionar. La salida de hoy es la entrada de la siguiente semana.",
      "loop.s1": "Calibrar",
      "loop.s2": "Planear",
      "loop.s3": "Adaptar",
      "loop.s4": "Ejecutar",
      "loop.s5": "Evolucionar",

      "cal.tag": "01 · Calibración",
      "cal.title": "Sin datos, no hay protocolo.",
      "cal.lead":
        "Objetivo, equipo, horario, sueño, estrés, lesiones y deportes externos. ARMATUS no inventa tu semana. La calcula.",
      "cal.cap1": "Perfil",
      "cal.cap2": "Objetivo",
      "cal.cap3": "Entrenamiento",
      "cal.cap4": "Horario",
      "cal.cap5": "Carga de vida",

      "plan.tag": "02 · Plan semanal",
      "plan.title": "Overload con mapa. No ego.",
      "plan.lead":
        "Cada semana tiene rumbo, dosis y razón. Empuja la progresión y ayuda a evitar excesos de carga. El roadmap es visible — no improvisado.",
      "plan.cap1": "Semana",
      "plan.cap2": "Rationale",
      "plan.cap3": "Modos",
      "plan.subTag": "Readiness",
      "plan.subTitle": "Primero el techo. Después la carga.",
      "plan.subLead":
        "Fatiga acumulada. Sueño. Notas como “rodilla sensible”. El plan se arma bajo capacidad real — no bajo ilusión.",
      "plan.cap4": "Techo",
      "plan.designTag": "Control",
      "plan.designTitle": "Tú defines. El sistema dosifica.",
      "plan.designLead":
        "Plantilla, brief o chat: “lower body el lunes”. Ves la propuesta con rationale. Aceptas — o mantienes la semana vigente.",
      "plan.cap5": "Diseño",
      "plan.cap6": "Chat",
      "plan.arsenalTag": "Capacidades",
      "plan.arsenalTitle": "Herramientas. Mismo criterio.",
      "plan.a1t": "Regenerar con memoria",
      "plan.a1b":
        "La semana nueva parte de logs y PRs. Ajusta volumen, foco y recuperación con evidencia.",
      "plan.a2t": "Diseñar la semana",
      "plan.a2b":
        "Defines días, rests y deportes. ARMATUS completa dosis y lo firma como plan oficial.",
      "plan.a3t": "Plantillas",
      "plan.a3b":
        "Full body ×3, upper/lower ×4, base 5K. Atajos sin perder personalización.",
      "plan.a4t": "Deload y vacaciones",
      "plan.a4b":
        "Bajas carga o pausas. El protocolo sigue. El regreso no se inventa.",
      "plan.a5t": "Mapa de overload",
      "plan.a5b": "Ves la trayectoria de progresión — no solo la sesión de hoy.",
      "plan.a6t": "Sesión custom",
      "plan.a6b":
        "Sales del plan del día en Coach. El registro sigue alimentando Journey.",
      "plan.cap7": "Overload",

      "coach.tag": "03 · Coach del día",
      "coach.title": "El plan es la brújula. Hoy es la dosis.",
      "coach.lead":
        "Energía, sueño, tiempo, lugar, foco. El coach actúa con lógica fría: reduce, sustituye, omite o carga a full. Sin motivación vacía.",
      "coach.cap1": "Check-in",
      "coach.cap2": "Sesión",

      "track.tag": "04 · Tracker · Técnica",
      "track.title": "Ejecución limpia. Datos limpios.",
      "track.lead":
        "Series, carga, rest, alternativas con pick del coach. Setup, errores, respiración — con bocetos. Autosave. La señal no manda en el gym.",
      "track.cap1": "En vivo",
      "track.cap2": "Guía",
      "track.cap3": "Sesión",
      "track.bocetoLabel": "Bocetos de técnica",

      "floor.tag": "Herramientas de piso",
      "floor.title": "Menos cuentas mentales. Más series limpias.",
      "floor.lead":
        "Calculadora de discos por lado, 1RM estimado en vivo contra tu última sesión y un resumen listo para compartir. Todo dentro del tracker, sin salir de la serie.",
      "floor.cap1": "Discos por lado",
      "floor.cap2": "1RM en vivo",
      "floor.cap3": "Resumen",

      "own.tag": "Entrena a tu manera",
      "v12.title": "El plan se escribe. El gym se comparte.",
      "v12.lead":
        "Compañero de entreno con código de 6 caracteres. Rutinas y semana a mano. Informe prescrito vs real. Tracker con descanso automático, PR en vivo, kg/lbs y recordatorios. Descarga y entrena: ARMATUS es gratis.",
      "v12.cap1": "Gym Bro",
      "v12.cap2": "Entreno",
      "v12.cap3": "Informe",
      "v12.cap4": "A mano",
      "v12.broTag": "Gym Bro",
      "v12.broTitle": "Un código. Tú eliges qué se ve.",
      "v12.broLead":
        "Invitas con 6 caracteres. Plan semanal, solo hoy o solo rutinas. Pesos y logs, si quieres. Copias o corres el entreno del otro en un toque. Cero ruido por serie.",
      "v12.manTag": "Control",
      "v12.manTitle": "Si la semana ya está clara, escríbela.",
      "v12.manLead":
        "Mis rutinas y Escribir a mano. El workout o el plan semanal conviven con el plan IA y con lo que asigne el coach.",
      "v12.repTag": "Evidencia",
      "v12.repTitle": "Prescrito vs. real.",
      "v12.repLead":
        "Series, reps y cargas lado a lado. Lo no planeado queda marcado. Completado y perdido se distinguen. El resumen de sesión o de semana se comparte.",
      "v12.t1": "Descanso automático",
      "v12.t1b":
        "Al registrar la serie, el rest arranca. El siguiente set no espera un cronómetro aparte.",
      "v12.t2": "PR en vivo",
      "v12.t2b": "Si el set es marca nueva, ARMATUS lo celebra en el momento. Journey lo guarda.",
      "v12.t3": "kg / lbs",
      "v12.t3b": "Cambias la unidad en el tracker. La carga se lee como entrenas.",
      "v12.t4": "Recordatorios",
      "v12.t4b": "Avisos de entreno, solo si los activas. El protocolo no persigue.",
      "v12.t5": "Gratis",
      "v12.t5b": "Descarga ARMATUS y entrena. El sistema completo es gratis.",

      "journey.tag": "05 · Journey",
      "journey.title": "La evidencia manda la siguiente carga.",
      "journey.lead":
        "PRs, volumen, curvas, gym y deporte. No es un feed. Es el dataset con el que ARMATUS regenera la semana.",
      "journey.cap": "Evidencia",

      "life.tag": "Híbrido",
      "life.title": "La carrera también carga el sistema.",
      "life.lead":
        "Running, bici, natación, triatlón. El deporte externo entra al algoritmo como fatiga real — no como nota al margen. La semana de fuerza se ajusta a la carga total.",
      "life.c3t": "Deportes en el protocolo",
      "life.c3b":
        "Cada sesión de resistencia cuenta para recuperación y dosis. El plan de fuerza responde.",
      "life.c1t": "Límites y lesiones",
      "life.c1b": "Historial, notas del día, ejercicios vetados. El ego no manda.",
      "life.c2t": "Deload y vacaciones",
      "life.c2b": "Reduces o pausas sin romper el hilo del protocolo.",
      "life.c4t": "Horarios reales",
      "life.c4b": "Ventanas por día, two-a-days, equipo mínimo en viaje.",
      "life.c5t": "Chat del plan",
      "life.c5b": "Pides el cambio. Revisas el rationale. Aceptas o mantienes.",
      "life.c6t": "Offline en el gym",
      "life.c6b": "Autosave, pausa, cola offline. El set no espera Wi‑Fi.",
      "life.cap": "Sport log",

      "cta.lead": "Arma el sistema. Deja de improvisar.",
      "cta.free": "Gratis · Descarga y entrena.",
      "cta.store": "Descargar en App Store",
      "cta.contact": "Contacto",
      "footer.privacy": "Privacidad",
      "footer.terms": "Términos",
      "footer.coach": "Portal para coaches",
      "skip": "Ir al contenido",
      "footer.note": "Guía general de entrenamiento. No es consejo médico.",
      title: "ARMATUS — Arquitectura de fuerza. Sin improvisar.",
    },
    en: {
      "nav.cta": "Get the app",
      "hero.lineA": "Strength isn’t improvised.",
      "hero.lineB": "It’s built.",
      "hero.cta": "Download on the App Store",
      "hero.secondary": "See the architecture",
      "hero.free": "Free · Download and train.",

      "name.title": "Armed. Equipped. Fortified.",
      "name.latin": "armātus — from Latin: armed, equipped, fortified",
      "name.body":
        "ARMATUS is training architecture. A week with direction. A session with dose. Technique with a standard. Memory that sets the next load.",
      "why.title": "For athletes who refuse generic advice.",
      "why.body":
        "Strength, hypertrophy, and structured endurance in one system. ARMATUS accounts for your total load — gym and sport — to help you progress sustainably.",

      "pos.tag": "Principle",
      "pos.title": "Architecture. Not lists.",
      "pos.lead":
        "A closed protocol: calibrate you, build the week, dose the day, log with precision, regenerate from evidence.",
      "pos.badLabel": "Generic noise",
      "pos.bad":
        "Loose routines. No overload map. Runs don’t count. Fatigue is ignored until it hurts.",
      "pos.goodLabel": "ARMATUS",
      "pos.good":
        "Deep profile. Week with logic. Readiness before load. Tracker with a technical standard. Journey that feeds the next cycle. EN / ES.",

      "crit.tag": "Criterion",
      "crit.title": "Personalized isn’t an adjective. It’s a calculation.",
      "crit.lead":
        "Two similar athletes don’t get the same calendar or the same lifts. The model is chosen from your goal. The dose, from your evidence. The split can repeat; the lineup cannot.",
      "crit.k1": "Specificity",
      "crit.k2": "Overload",
      "crit.k3": "Recovery",
      "crit.k4": "Volume",
      "crit.k5": "RPE / RIR",
      "crit.k6": "Individualization",
      "crit.inTitle": "What enters the calculation",
      "crit.inLead":
        "Personalized is not putting your name on a PPL. It is using every input you give — and rebuilding the week when those inputs change.",
      "crit.i1t": "Goal and deadline",
      "crit.i1b":
        "Hypertrophy, strength, cut, event, or in-season sport. A close deadline peaks; a distant one builds the base. The model is never copied from an example.",
      "crit.i2t": "Calendar and equipment",
      "crit.i2b":
        "Days, duration, real windows, two-a-days, travel. Only lifts you can run with what you have — no invented machines.",
      "crit.i3t": "Body and bans",
      "crit.i3b":
        "Injuries, exercises to avoid, style, dislikes. Ego doesn’t set the session. The protocol works inside your limits.",
      "crit.i4t": "Life capacity",
      "crit.i4b":
        "Sleep, stress, level, and years of practice. Ceiling first. Load second.",
      "crit.i5t": "Memory and sport",
      "crit.i5b":
        "Logs, PRs, the day’s check-in (energy, time, place), plus running, cycling, or swimming. External fatigue counts. Next week does not start from zero.",
      "crit.scTitle": "What it stands on",
      "crit.scLead":
        "Inspired by common strength-training principles: specificity, progressive overload, recovery, and individualization. Creative with criteria — not random novelty.",
      "crit.s1t": "Specificity",
      "crit.s1b":
        "The stimulus is chosen from the goal. Strength privileges compounds and recovery. Hypertrophy doses hard sets per muscle. An event builds the week around that test.",
      "crit.s2t": "Progressive overload",
      "crit.s2b":
        "At most one or two sticky compounds for overload. The rest rotate angle, implement, or A vs B emphasis. The new week adds load, reps, or density only when logs justify it.",
      "crit.s3t": "48–72 h recovery",
      "crit.s3b":
        "Hard same-muscle sessions are spaced. External sport enters as real fatigue. Rest is programmed — not an empty gap.",
      "crit.s4t": "Volume MEV → MAV",
      "crit.s4b":
        "From minimum effective to maximum adaptive. Beginners practice more with fewer hard sets. Advanced athletes dose more when they recover. Volume and intensity never spike together.",
      "crit.s5t": "RPE / RIR and deload",
      "crit.s5b":
        "Last compound sets around RPE 7–8. Failure is not the standard. If short sleep, high stress, or joint pain stack, volume drops ~40–50% before you push again.",

      "loop.tag": "Protocol",
      "loop.title": "A closed loop. Each pass, sharper.",
      "loop.lead":
        "Calibrate → plan → adapt → execute → evolve. Today’s output is next week’s input.",
      "loop.s1": "Calibrate",
      "loop.s2": "Plan",
      "loop.s3": "Adapt",
      "loop.s4": "Execute",
      "loop.s5": "Evolve",

      "cal.tag": "01 · Calibration",
      "cal.title": "No data. No protocol.",
      "cal.lead":
        "Goal, equipment, schedule, sleep, stress, injuries, external sports. ARMATUS doesn’t invent your week. It calculates it.",
      "cal.cap1": "Profile",
      "cal.cap2": "Goal",
      "cal.cap3": "Training",
      "cal.cap4": "Schedule",
      "cal.cap5": "Life load",

      "plan.tag": "02 · Weekly plan",
      "plan.title": "Overload with a map. Not ego.",
      "plan.lead":
        "Every week has direction, dose, and rationale. It pushes progression and helps avoid excessive loading. The roadmap is visible — never guessed.",
      "plan.cap1": "Week",
      "plan.cap2": "Rationale",
      "plan.cap3": "Modes",
      "plan.subTag": "Readiness",
      "plan.subTitle": "Ceiling first. Load second.",
      "plan.subLead":
        "Accumulated fatigue. Sleep. Notes like “sore knee.” The plan builds under real capacity — not fantasy.",
      "plan.cap4": "Ceiling",
      "plan.designTag": "Control",
      "plan.designTitle": "You define. The system doses.",
      "plan.designLead":
        "Template, brief, or chat: “lower body on Monday.” See the proposal with rationale. Accept — or keep the live week.",
      "plan.cap5": "Design",
      "plan.cap6": "Chat",
      "plan.arsenalTag": "Capabilities",
      "plan.arsenalTitle": "Tools. Same judgment.",
      "plan.a1t": "Regenerate with memory",
      "plan.a1b":
        "The new week starts from logs and PRs. Volume, focus, recovery — adjusted by evidence.",
      "plan.a2t": "Design the week",
      "plan.a2b":
        "You set days, rests, sports. ARMATUS fills doses and signs it as the official plan.",
      "plan.a3t": "Templates",
      "plan.a3b":
        "Full body ×3, upper/lower ×4, 5K base. Shortcuts without losing personalization.",
      "plan.a4t": "Deload & vacation",
      "plan.a4b":
        "Drop load or pause. The protocol stays intact. The return isn’t invented.",
      "plan.a5t": "Overload map",
      "plan.a5b": "See the progression trajectory — not only today’s session.",
      "plan.a6t": "Custom session",
      "plan.a6b":
        "Leave today’s plan in Coach. The log still feeds Journey.",
      "plan.cap7": "Overload",

      "coach.tag": "03 · Daily coach",
      "coach.title": "The plan is the compass. Today is the dose.",
      "coach.lead":
        "Energy, sleep, time, place, focus. The coach acts with cold logic: reduce, swap, skip, or go full. No empty motivation.",
      "coach.cap1": "Check-in",
      "coach.cap2": "Session",

      "track.tag": "04 · Tracker · Technique",
      "track.title": "Clean execution. Clean data.",
      "track.lead":
        "Sets, load, rest, alternatives with a coach pick. Setup, faults, breathing — with bocetos. Autosave. Signal doesn’t run the gym.",
      "track.cap1": "Live",
      "track.cap2": "Guide",
      "track.cap3": "Session",
      "track.bocetoLabel": "Technique bocetos",

      "floor.tag": "Floor tools",
      "floor.title": "Less mental math. Cleaner sets.",
      "floor.lead":
        "A per-side plate calculator, a live estimated 1RM against your last session, and a recap ready to share. All inside the tracker, without leaving the set.",
      "floor.cap1": "Plates per side",
      "floor.cap2": "Live e1RM",
      "floor.cap3": "Recap",

      "own.tag": "Train your way",
      "v12.title": "Write the plan. Share the gym.",
      "v12.lead":
        "A training partner on a 6-character code. Routines and the week, written by hand. Prescribed vs actual report. Tracker with automatic rest, live PRs, kg/lbs, and reminders. Download and train: ARMATUS is free.",
      "v12.cap1": "Gym Bro",
      "v12.cap2": "Train",
      "v12.cap3": "Report",
      "v12.cap4": "By hand",
      "v12.broTag": "Gym Bro",
      "v12.broTitle": "One code. You choose what is visible.",
      "v12.broLead":
        "Invite with 6 characters. Full weekly plan, today only, or routines only. Weights and logs, if you want. Copy or run each other’s workout in one tap. Zero noise per set.",
      "v12.manTag": "Control",
      "v12.manTitle": "If the week is already clear, write it.",
      "v12.manLead":
        "My Routines and Write Manually. The workout or the weekly plan sits beside the AI plan and any coach assignment.",
      "v12.repTag": "Evidence",
      "v12.repTitle": "Prescribed vs. actual.",
      "v12.repLead":
        "Sets, reps, and loads side by side. Unplanned work is tagged. Missed and completed stay distinct. Session and weekly summaries share cleanly.",
      "v12.t1": "Automatic rest",
      "v12.t1b":
        "Log the set and rest starts. The next set does not wait on a separate clock.",
      "v12.t2": "Live PR",
      "v12.t2b": "If the set is a new mark, ARMATUS celebrates it then. Journey keeps it.",
      "v12.t3": "kg / lbs",
      "v12.t3b": "Switch the unit in the tracker. Load reads the way you train.",
      "v12.t4": "Reminders",
      "v12.t4b": "Training reminders, only if you turn them on. The protocol does not chase.",
      "v12.t5": "Free",
      "v12.t5b": "Download ARMATUS and train. The full system is free.",

      "journey.tag": "05 · Journey",
      "journey.title": "Evidence sets the next load.",
      "journey.lead":
        "PRs, volume, curves, gym and sport. Not a feed. The dataset ARMATUS uses to regenerate the week.",
      "journey.cap": "Evidence",

      "life.tag": "Hybrid",
      "life.title": "The run loads the system too.",
      "life.lead":
        "Running, cycling, swimming, triathlon prep. External sport enters the algorithm as real fatigue — not a footnote. Strength week adjusts to total load.",
      "life.c3t": "Sports in the protocol",
      "life.c3b":
        "Every endurance session counts toward recovery and dose. The strength plan responds.",
      "life.c1t": "Limits & injuries",
      "life.c1b": "History, day notes, banned lifts. Ego doesn’t set the session.",
      "life.c2t": "Deload & vacation",
      "life.c2b": "Reduce or pause without breaking the protocol thread.",
      "life.c4t": "Real schedules",
      "life.c4b": "Day windows, two-a-days, minimal gear while traveling.",
      "life.c5t": "Plan chat",
      "life.c5b": "Request the change. Review the rationale. Accept or hold.",
      "life.c6t": "Offline in the gym",
      "life.c6b": "Autosave, pause, offline queue. The set doesn’t wait on Wi‑Fi.",
      "life.cap": "Sport log",

      "cta.lead": "Build the system. Stop improvising.",
      "cta.free": "Free · Download and train.",
      "cta.store": "Download on the App Store",
      "cta.contact": "Contact",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "footer.coach": "Coach portal",
      "skip": "Skip to content",
      "footer.note": "General training guidance. Not medical advice.",
      title: "ARMATUS — Strength architecture. No improvisation.",
    },
  };

  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll(".lang-btn"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const typeRoot = document.querySelector("[data-hero-type]");
  const typeA = document.querySelector("[data-type-a]");
  const typeB = document.querySelector("[data-type-b]");
  let typeToken = 0;

  function sleep(ms, token) {
    return new Promise((resolve) => {
      window.setTimeout(() => {
        if (token === typeToken) resolve(true);
        else resolve(false);
      }, ms);
    });
  }

  async function typeLine(el, text, token, charMs) {
    el.textContent = "";
    for (let i = 0; i < text.length; i += 1) {
      if (token !== typeToken) return false;
      el.textContent = text.slice(0, i + 1);
      const ch = text[i];
      const pause = ch === " " ? charMs * 0.45 : ch === "." || ch === "," ? charMs * 2.2 : charMs;
      const ok = await sleep(pause, token);
      if (!ok) return false;
    }
    return true;
  }

  async function runTypewriter(lang) {
    if (!typeRoot || !typeA || !typeB) return;
    const dict = COPY[lang] || COPY.es;
    const lineA = dict["hero.lineA"];
    const lineB = dict["hero.lineB"];
    const token = ++typeToken;

    typeRoot.classList.remove("is-typed", "is-arming");
    typeA.textContent = "";
    typeB.textContent = "";
    typeB.classList.remove("is-lit");

    if (reduceMotion) {
      typeA.textContent = lineA;
      typeB.textContent = lineB;
      typeB.classList.add("is-lit");
      typeRoot.classList.add("is-typed", "is-arming");
      return;
    }

    const okA = await typeLine(typeA, lineA, token, 38);
    if (!okA) return;
    const pauseOk = await sleep(420, token);
    if (!pauseOk) return;

    typeRoot.classList.add("is-arming");
    const okB = await typeLine(typeB, lineB, token, 52);
    if (!okB) return;

    typeB.classList.add("is-lit");
    typeRoot.classList.add("is-typed");
  }

  function screenSrc(screenId, lang) {
    if (lang === "es") return `assets/screens/es/${screenId}.webp`;
    return `assets/screens/${screenId}.webp`;
  }

  function applyScreens(lang) {
    document.querySelectorAll("img[data-screen]").forEach((img) => {
      const id = img.getAttribute("data-screen");
      if (!id) return;
      const next = screenSrc(id, lang);
      if (img.getAttribute("src") === next) return;
      if (img.hasAttribute("srcset")) {
        const base = next.replace(/\.webp$/, "");
        img.setAttribute("srcset", `${base}-480.webp 480w, ${base}.webp 960w`);
      }
      img.setAttribute("src", next);
    });
  }

  function applyLang(lang) {
    const dict = COPY[lang] || COPY.es;
    root.lang = lang;
    document.title = dict.title;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] != null) el.textContent = dict[key];
    });
    buttons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    applyScreens(lang);
    try {
      localStorage.setItem("armatus-lang", lang);
    } catch (_) {
      /* ignore */
    }
    runTypewriter(lang);
  }

  let saved = null;
  try {
    saved = localStorage.getItem("armatus-lang");
  } catch (_) {
    /* ignore */
  }
  // First visit: the browser's language. The ES / EN switch always wins after that.
  const browserLang = /^es/i.test(navigator.language || "es") ? "es" : "en";
  applyLang(saved === "en" || saved === "es" ? saved : browserLang);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) applyLang(lang);
    });
  });

  if (!reduceMotion && "IntersectionObserver" in window) {
    const narrow = window.matchMedia("(max-width: 899px)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      {
        // Reveal earlier on phones so sections don't sit invisible mid-scroll
        rootMargin: narrow ? "0px 0px -2% 0px" : "0px 0px -8% 0px",
        threshold: narrow ? 0.06 : 0.12,
      }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  const topbar = document.querySelector("[data-topbar]");
  if (topbar) {
    const onScroll = () => {
      topbar.classList.toggle("is-solid", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
})();

/* Decorative loops start on first interaction (or once the page has settled)
   so first paint and input stay fast on phones; off-screen loops pause. */
(function () {
  const html = document.documentElement;
  const events = ["pointerdown", "touchstart", "keydown", "wheel", "scroll"];
  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    html.classList.remove("motion-hold");
    events.forEach((e) => window.removeEventListener(e, release, true));
  };
  events.forEach((e) => window.addEventListener(e, release, { capture: true, passive: true }));
  const later = () => setTimeout(release, 6000);
  if (document.readyState === "complete") later();
  else window.addEventListener("load", later, { once: true });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.target.classList.toggle("anim-off", !en.isIntersecting)),
      { rootMargin: "120px 0px" }
    );
    document.querySelectorAll("main > section, .site-footer, footer").forEach((s) => io.observe(s));
  }
})();
