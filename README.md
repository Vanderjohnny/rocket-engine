# Rocket Engine

An interactive 3D rocket engine that runs in your browser.

**Open the page:** https://vanderjohnny.github.io/rocket-engine/

- **Engine:** start it, change the power, tilt it, raise the altitude and look inside the pumps.
- **Assembly:** 22 steps for the engine and 13 for the rocket, with the function, material and fit of each part.
- **Rocket:** the full rocket to scale, with launch, stage separation and a size comparison.

## Changing the page

The part descriptions are in `src/textos.js`. The finished page is in `docs`.

```
npm install
npm start        # opens at http://localhost:8000
npm run build    # updates docs/app.js
```

## About the model

An educational model inspired by Raptor and Starship, with approximate values. It is not an engineering reference and is not affiliated with SpaceX.

Built with [three.js](https://threejs.org) (MIT license) and the Archivo typeface (SIL Open Font License). Modeled in Blender.

Created by [Alexandre Guerra](https://www.instagram.com/alexandreguerrra/).
