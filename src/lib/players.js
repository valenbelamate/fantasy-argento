// Jugadores de respaldo cuando la API no está disponible
export const FALLBACK_PLAYERS = [
  { id:1,  name:"Walter Benítez",      photo:null, team:"River Plate",        pos:"ARQ", price:7.0,  pts:58, stats:{ appearances:18, goals:0, assists:0, rating:"6.85", yellowCards:1, redCards:0 } },
  { id:2,  name:"Sergio Romero",       photo:null, team:"Boca Juniors",       pos:"ARQ", price:5.5,  pts:42, stats:{ appearances:15, goals:0, assists:0, rating:"6.60", yellowCards:0, redCards:0 } },
  { id:3,  name:"Agustín Marchesín",   photo:null, team:"Racing Club",        pos:"ARQ", price:6.0,  pts:51, stats:{ appearances:16, goals:0, assists:0, rating:"6.72", yellowCards:1, redCards:0 } },
  { id:4,  name:"Gabriel Arias",       photo:null, team:"Racing Club",        pos:"ARQ", price:5.0,  pts:38, stats:{ appearances:12, goals:0, assists:0, rating:"6.50", yellowCards:0, redCards:0 } },
  { id:5,  name:"Juan Musso",          photo:null, team:"Atlético Tucumán",   pos:"ARQ", price:6.5,  pts:54, stats:{ appearances:17, goals:0, assists:0, rating:"6.78", yellowCards:0, redCards:0 } },
  { id:6,  name:"Esteban Andrada",     photo:null, team:"Boca Juniors",       pos:"ARQ", price:6.0,  pts:49, stats:{ appearances:15, goals:0, assists:0, rating:"6.65", yellowCards:1, redCards:0 } },
  { id:7,  name:"Nicolás Otamendi",    photo:null, team:"Vélez Sársfield",    pos:"DEF", price:9.0,  pts:72, stats:{ appearances:18, goals:2, assists:1, rating:"7.10", yellowCards:3, redCards:0 } },
  { id:8,  name:"Lisandro Martínez",   photo:null, team:"Independiente",      pos:"DEF", price:8.5,  pts:67, stats:{ appearances:17, goals:1, assists:2, rating:"7.00", yellowCards:2, redCards:0 } },
  { id:9,  name:"Emanuel Mammana",     photo:null, team:"River Plate",        pos:"DEF", price:7.5,  pts:61, stats:{ appearances:16, goals:1, assists:0, rating:"6.90", yellowCards:2, redCards:0 } },
  { id:10, name:"Marcos Rojo",         photo:null, team:"Boca Juniors",       pos:"DEF", price:7.0,  pts:59, stats:{ appearances:15, goals:2, assists:0, rating:"6.85", yellowCards:4, redCards:1 } },
  { id:11, name:"Lucas Merolla",       photo:null, team:"San Lorenzo",        pos:"DEF", price:6.5,  pts:54, stats:{ appearances:16, goals:0, assists:1, rating:"6.70", yellowCards:2, redCards:0 } },
  { id:12, name:"Nehuén Pérez",        photo:null, team:"Atlético Tucumán",   pos:"DEF", price:6.0,  pts:49, stats:{ appearances:14, goals:1, assists:0, rating:"6.65", yellowCards:3, redCards:0 } },
  { id:13, name:"Facundo Medina",      photo:null, team:"Talleres",           pos:"DEF", price:5.5,  pts:44, stats:{ appearances:13, goals:0, assists:1, rating:"6.60", yellowCards:3, redCards:0 } },
  { id:14, name:"Paulo Díaz",          photo:null, team:"River Plate",        pos:"DEF", price:7.0,  pts:56, stats:{ appearances:16, goals:0, assists:0, rating:"6.80", yellowCards:2, redCards:0 } },
  { id:15, name:"Carlos Izquierdoz",   photo:null, team:"Boca Juniors",       pos:"DEF", price:6.5,  pts:52, stats:{ appearances:15, goals:1, assists:0, rating:"6.72", yellowCards:3, redCards:0 } },
  { id:16, name:"Nahuel Molina",       photo:null, team:"Talleres",           pos:"DEF", price:8.0,  pts:65, stats:{ appearances:17, goals:1, assists:3, rating:"6.95", yellowCards:2, redCards:0 } },
  { id:17, name:"Leonel Di Plácido",   photo:null, team:"Racing Club",        pos:"DEF", price:6.0,  pts:48, stats:{ appearances:14, goals:0, assists:2, rating:"6.65", yellowCards:2, redCards:0 } },
  { id:18, name:"Gastón Togni",        photo:null, team:"San Lorenzo",        pos:"DEF", price:5.0,  pts:40, stats:{ appearances:12, goals:0, assists:0, rating:"6.50", yellowCards:1, redCards:0 } },
  { id:19, name:"Rodrigo De Paul",     photo:null, team:"Racing Club",        pos:"MED", price:11.5, pts:89, stats:{ appearances:18, goals:4, assists:6, rating:"7.45", yellowCards:3, redCards:0 } },
  { id:20, name:"Exequiel Palacios",   photo:null, team:"River Plate",        pos:"MED", price:10.0, pts:81, stats:{ appearances:17, goals:3, assists:5, rating:"7.30", yellowCards:2, redCards:0 } },
  { id:21, name:"Matías Zaracho",      photo:null, team:"Racing Club",        pos:"MED", price:9.5,  pts:77, stats:{ appearances:17, goals:3, assists:4, rating:"7.20", yellowCards:2, redCards:0 } },
  { id:22, name:"Kevin Mac Allister",  photo:null, team:"Argentinos Juniors", pos:"MED", price:8.5,  pts:69, stats:{ appearances:16, goals:2, assists:4, rating:"7.05", yellowCards:3, redCards:0 } },
  { id:23, name:"Agustín Almendra",    photo:null, team:"Boca Juniors",       pos:"MED", price:7.5,  pts:62, stats:{ appearances:15, goals:2, assists:3, rating:"6.92", yellowCards:3, redCards:0 } },
  { id:24, name:"Franco Carboni",      photo:null, team:"River Plate",        pos:"MED", price:7.0,  pts:57, stats:{ appearances:15, goals:1, assists:3, rating:"6.85", yellowCards:1, redCards:0 } },
  { id:25, name:"Fernando Zuqui",      photo:null, team:"Talleres",           pos:"MED", price:6.0,  pts:48, stats:{ appearances:14, goals:1, assists:2, rating:"6.68", yellowCards:2, redCards:0 } },
  { id:26, name:"Enzo Fernández",      photo:null, team:"Defensa y Justicia", pos:"MED", price:9.0,  pts:74, stats:{ appearances:16, goals:2, assists:4, rating:"7.10", yellowCards:2, redCards:0 } },
  { id:27, name:"Thiago Almada",       photo:null, team:"Vélez Sársfield",    pos:"MED", price:8.0,  pts:66, stats:{ appearances:16, goals:2, assists:3, rating:"6.98", yellowCards:2, redCards:0 } },
  { id:28, name:"Cristian Pavón",      photo:null, team:"Boca Juniors",       pos:"MED", price:7.0,  pts:55, stats:{ appearances:14, goals:2, assists:2, rating:"6.82", yellowCards:1, redCards:0 } },
  { id:29, name:"Héctor Herrera",      photo:null, team:"Atlético Tucumán",   pos:"MED", price:6.5,  pts:50, stats:{ appearances:14, goals:1, assists:2, rating:"6.70", yellowCards:2, redCards:0 } },
  { id:30, name:"Ignacio Pussetto",    photo:null, team:"Huracán",            pos:"MED", price:6.5,  pts:52, stats:{ appearances:15, goals:2, assists:3, rating:"6.75", yellowCards:1, redCards:0 } },
  { id:31, name:"Lautaro Martínez",    photo:null, team:"Racing Club",        pos:"DEL", price:13.0, pts:98, stats:{ appearances:18, goals:9, assists:3, rating:"7.65", yellowCards:2, redCards:0 } },
  { id:32, name:"Julián Álvarez",      photo:null, team:"River Plate",        pos:"DEL", price:12.5, pts:94, stats:{ appearances:17, goals:8, assists:4, rating:"7.55", yellowCards:1, redCards:0 } },
  { id:33, name:"Darío Benedetto",     photo:null, team:"Boca Juniors",       pos:"DEL", price:10.5, pts:83, stats:{ appearances:16, goals:7, assists:2, rating:"7.30", yellowCards:2, redCards:0 } },
  { id:34, name:"Lucas Alario",        photo:null, team:"Independiente",      pos:"DEL", price:9.5,  pts:76, stats:{ appearances:16, goals:6, assists:1, rating:"7.15", yellowCards:1, redCards:0 } },
  { id:35, name:"Adolfo Gaich",        photo:null, team:"San Lorenzo",        pos:"DEL", price:8.0,  pts:65, stats:{ appearances:15, goals:5, assists:2, rating:"7.00", yellowCards:1, redCards:0 } },
  { id:36, name:"Jonathan Calleri",    photo:null, team:"San Lorenzo",        pos:"DEL", price:8.5,  pts:71, stats:{ appearances:16, goals:6, assists:2, rating:"7.08", yellowCards:2, redCards:0 } },
  { id:37, name:"Ramón Ábila",         photo:null, team:"Huracán",            pos:"DEL", price:7.5,  pts:58, stats:{ appearances:15, goals:5, assists:1, rating:"6.90", yellowCards:2, redCards:0 } },
  { id:38, name:"Mateo Retegui",       photo:null, team:"Tigre",              pos:"DEL", price:7.0,  pts:54, stats:{ appearances:14, goals:4, assists:1, rating:"6.85", yellowCards:1, redCards:0 } },
  { id:39, name:"Miguel Merentiel",    photo:null, team:"Defensa y Justicia", pos:"DEL", price:6.5,  pts:49, stats:{ appearances:14, goals:4, assists:1, rating:"6.78", yellowCards:1, redCards:0 } },
  { id:40, name:"Lucas Boyé",          photo:null, team:"Racing Club",        pos:"DEL", price:7.5,  pts:61, stats:{ appearances:15, goals:5, assists:2, rating:"6.92", yellowCards:2, redCards:0 } },
  { id:41, name:"Germán Cano",         photo:null, team:"Independiente",      pos:"DEL", price:8.0,  pts:64, stats:{ appearances:15, goals:5, assists:2, rating:"6.98", yellowCards:1, redCards:0 } },
  { id:42, name:"Braian Romero",       photo:null, team:"River Plate",        pos:"DEL", price:6.0,  pts:47, stats:{ appearances:13, goals:4, assists:1, rating:"6.75", yellowCards:1, redCards:0 } },
]

export const POS_COLOR = { ARQ:"#f59e0b", DEF:"#3b82f6", MED:"#10b981", DEL:"#ef4444" }
export const POS_EMOJI  = { ARQ:"🧤", DEF:"🛡️", MED:"⚡", DEL:"🔥" }
export const POS_LABEL  = { ARQ:"Arqueros", DEF:"Defensores", MED:"Mediocampistas", DEL:"Delanteros" }

// Alias para retrocompatibilidad
export const ALL_PLAYERS = FALLBACK_PLAYERS
