# Reduced Tour · A 360° factory visit

[Play the scene four game](https://sheephack.github.io/vr-reduced-tour/)

A five-scene WebXR visit to a confectionery factory. The public preview opens the interactive game from scene four. Choose four illustrated cards in the right order to make a chocolate-covered wafer. The game and tour are in Spanish.

The repository includes the tour code and interface. The factory photographs, narrated video, and background music are excluded from this repository.

## Portfolio adaptation

I developed the original experience from a supplied visual design. My work included scene navigation, the in-world interface, media playback, the sequencing game, and browser and WebXR controls. I adapted the artwork, packaging, text, and video for this portfolio version to keep the original brand and product unnamed.

## Controls for the full tour

- On desktop, select **Comenzar**, drag to look around, and click the arrows to move. The sound icon controls background music.
- Open the video in the second scene. The music is muted while the narrator explains the process. Close the video to continue.
- In the fourth scene, use the game icon and select the four cards in order. You can retry or continue to the final scene.
- On a compatible headset, open the full tour over HTTPS in a WebXR browser. Enter immersive mode and aim the controller at a target to select it.

The immersive controls were tested in an emulated headset. Physical headset testing is still pending.

## Run locally

From the repository root, start a local server and open the [game](http://localhost:8000/docs/). The site loads scene data and HTML fragments over HTTP.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

For the [full tour](http://localhost:8000/tour.html), supply the five equirectangular panoramas in `docs/images/` (`14.jpg`, `15.jpg`, `17.jpg`, `18.jpg`, `34.jpg`), `docs/video/main-video.mp4`, and `docs/audio/ambiente.mp3`. These files are ignored by Git.

## Project structure

- `tour.html`, `docs/main.css` and `docs/script.js` contain the scene, styles and interaction logic.
- `docs/index.html` is the standalone game preview. It shares `docs/game.js`, the HTML fragment, scene data, and artwork with the tour.
- `docs/data/` contains the scene configuration and interface fragments.
- `docs/images/` contains the interface artwork.

GitHub Pages serves `/docs` on `main`. No build step is required. The tour uses [A-Frame](docs/vendor/LICENSE-aframe.txt), [HTML Embed](docs/vendor/LICENSE-htmlembed.txt) and [Poppins](docs/src/fonts/OFL.txt). The bundled HTML Embed component resolves assets using the document base URL and checks that panels are still mounted before drawing them.
