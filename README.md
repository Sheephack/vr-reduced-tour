# Reduced Tour · A 360° factory visit

[Start the full 360° tour](https://sheephack.github.io/vr-reduced-tour/)

Visit a confectionery factory in five panoramic scenes. Watch the production video, then put four illustrated steps in order to make a chocolate-covered wafer. The tour works in a desktop browser and supports immersive WebXR. The interface, narration, and game are in Spanish.

[Play the game on its own](https://sheephack.github.io/vr-reduced-tour/game.html)

## Portfolio adaptation

I developed the original experience from a supplied visual design. My work included scene navigation, the in-world interface, media playback, the sequencing game, and browser and WebXR controls. I adapted the artwork, packaging, text, and video for this portfolio version to keep the original brand and product unnamed.

## Explore the factory

- On desktop, select **Comenzar**, drag to look around, and click the arrows to move. The sound icon controls background music.
- Open the video in the second scene. The music is muted while the narrator explains the process. Close the video to continue.
- In the fourth scene, use the game icon and select the four cards in order. You can retry or continue to the final scene.
- On a compatible headset, open the full tour over HTTPS in a WebXR browser. Enter immersive mode and aim the controller at a target to select it.

The immersive controls were tested in an emulated headset. Physical headset testing is still pending.

## Run locally

From the repository root, start a local server and open the [tour](http://localhost:8000/) or the [standalone game](http://localhost:8000/game.html). Scene data and HTML fragments load over HTTP.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## Project structure

- `docs/index.html`, `docs/main.css` and `docs/script.js` contain the scene, styles and interaction logic.
- `docs/game.html` opens the standalone game. It shares `docs/game.js`, the HTML fragment, scene data, and artwork with the tour.
- `docs/data/` contains the scene configuration and interface fragments.
- `docs/images/` contains the five panoramas and interface artwork.
- `docs/video/` and `docs/audio/` contain the edited video and original background music.

GitHub Pages serves `/docs` on `main`. No build step is required. The tour uses [A-Frame](docs/vendor/LICENSE-aframe.txt), [HTML Embed](docs/vendor/LICENSE-htmlembed.txt) and [Poppins](docs/src/fonts/OFL.txt). The bundled HTML Embed component resolves assets using the document base URL and checks that panels are still mounted before drawing them.
