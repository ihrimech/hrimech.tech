import ReactMarkdown from "react-markdown";

const markdownContent = `
Hello/ Bonjour ᕕ( ᐛ )ᕗ
======================

Welcome to my corner of the web! I'm Ismail Hrimech, a passionate Scala and Spark developer, dedicated to sharing what I've learned to support developers at every level in reaching their full potential. When I'm not immersed in the world of coding, you'll often find me with my family, hiking, or cuddling my cats. Let's code and conquer new heights together!

Bienvenue sur mon espace en ligne ! Je suis Ismail Hrimech, un développeur passionné de Scala et Spark, dédié à la création de solutions élégantes et au partage des connaissances. Lorsque je ne suis pas sur mon poste de dev, vous me trouverez souvent à explorer les joies de la vie de famille, la randonnée et les petits câlins avec mes chats. Ce que j'aime le plus ?

Transmettre ! ٩( ๑╹ ꇴ╹)۶

[Me contacter par mail](mailto:ismail.hrimech@gmail.com)

![Never say you're not ready to tackle whatever task you have!](/img/notready.jpg)

Attributions:
------------
- <em>The [photo][0] used for part of the background.</em>
- <em>The [inspiration][1] came from vincentbernat</em>
- <em>Favicon generation by [realfavicongenerator][3]</em>

[0]: https://unsplash.com/fr/photos/texte-multicolore-YlVjrBkfXt8?utm_content=creditShareLink&utm_medium=referral&utm_source=unsplash
[1]: https://github.com/vincentbernat
[2]: /img/notready.jpg
[3]: https://realfavicongenerator.net/
`;

export default function Home() {
  return <ReactMarkdown>{markdownContent}</ReactMarkdown>;
}
