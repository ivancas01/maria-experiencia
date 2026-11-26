export const colorOptions = [
  { id: 'azul', label: 'Azul', hex: '#7EB8D4', emoji: '🩵' },
  { id: 'verde', label: 'Verde', hex: '#7EC8A4', emoji: '💚' },
  { id: 'morado', label: 'Morado', hex: '#B07EC8', emoji: '💜' },
  { id: 'rosa', label: 'Rosa', hex: '#E8809A', emoji: '🩷' },
  { id: 'rojo', label: 'Rojo', hex: '#D45C5C', emoji: '❤️' },
  { id: 'amarillo', label: 'Amarillo', hex: '#D4C05C', emoji: '💛' },
  { id: 'naranja', label: 'Naranja', hex: '#D4885C', emoji: '🧡' },
  { id: 'blanco', label: 'Blanco', hex: '#F5F0EA', emoji: '🤍' },
  { id: 'negro', label: 'Negro', hex: '#000000ff', emoji: '🖤' },
];

export const colorReactions = {
  azul: 'Azul... como el cielo antes de que salieran los fuegos artificiales aquella noche. Interesante elección, María.',
  verde: 'Verde, como la esperanza. Eso me dice mucho de ti... creo que tendremos que hablar de esto personalmente.',
  morado: 'Morado. Elegante y misterioso, justo como la persona que lo elige. Lo tendré muy presente.',
  rosa: 'Rosa, ¿eh? Bueno, parece que coincidimos en algo más de lo que imaginaba... aunque a mí me lo dijiste tú primero.',
  rojo: 'Rojo, apasionado. Definitivamente voy a tener que preguntarte esto en persona para ver si es verdad.',
  amarillo: 'Amarillo, brillante como tú. Creo que vamos a tener que seguir esta conversación en algún momento.',
  naranja: 'Naranja... ¿sabes que nunca hubiera adivinado eso? Un misterio menos, aunque quedan muchos por resolver.',
  blanco: 'Blanco, puro y clásico. Qué interesante elección. Voy a tener que recordar esto para cuando nos veamos.',
  negro: 'Negro... elegante, misterioso y con mucha personalidad. Aunque debo admitir que no imaginaba esa elección. Definitivamente, todavía me quedan muchas cosas por descubrir de ti, María.',
};

export const personalityQuestions = [
  {
    id: 'q1',
    question: '¿Crees en las casualidades?',
    options: [
      { id: 'si', label: 'Sí, definitivamente', response: 'Las casualidades son la manera en que el universo nos guiña el ojo. Me alegra que creas en ellas.' },
      { id: 'no', label: 'No, todo tiene una razón', response: 'Tienes razón... quizás algunas cosas estaban destinadas a ocurrir desde antes de que lo supiéramos.' },
      { id: 'quizas', label: 'Depende del momento', response: 'Respuesta sabia. A veces uno simplemente no puede distinguir entre el azar y el destino.' },
    ],
  },
  {
    id: 'q2',
    question: '¿Qué prefieres para una tarde perfecta?',
    options: [
      { id: 'peliculas', label: 'Una tarde de películas', response: 'Las películas también tienen magia... sobre todo en buena compañía.' },
      { id: 'salir', label: 'Salir a descubrir lugares', response: 'Explorar lugares nuevos... hay algo especial en descubrir el mundo junto a alguien.' },
      { id: 'ambos', label: 'Los dos suenan bien', response: 'La mejor respuesta posible. Las personas que disfrutan de ambas cosas son las más interesantes.' },
      { id: 'dormir', label: 'Dormir, verdad?', response: 'No te juzgo. Al fin y al cabo, hay momentos en los que lo mejor que puedes hacer es descansar.' },
    ],
  },
  {
    id: 'q3',
    question: '¿Qué es más bonito?',
    options: [
      { id: 'conversacion', label: 'Una conversación inesperada', response: 'Las conversaciones que no planeabas son a veces las más importantes de tu vida.' },
      { id: 'sonrisa', label: 'Una sonrisa inesperada', response: 'Una sonrisa en el momento justo puede cambiar completamente un día... o algo más.' },
      { id: 'ambos2', label: 'Las dos cosas', response: 'Claro que sí. Las dos juntas, en el momento correcto, son casi perfectas.' },
    ],
  },
  {
    id: 'q4',
    question: '¿Qué momento del día te parece más especial?',
    options: [
      { id: 'amanecer', label: 'El amanecer', response: 'Los amaneceres tienen algo de promesa, como que todo puede empezar de nuevo.' },
      { id: 'noche', label: 'La noche', response: 'La noche tiene algo especial... quizás por eso algunas noches se quedan guardadas para siempre.' },
      { id: 'atardecer', label: 'El atardecer', response: 'Los atardeceres son ese momento en que el tiempo parece detenerse un instante.' },
    ],
  },
];
