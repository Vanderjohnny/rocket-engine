# Rocket Engine

Motor de foguete interativo em 3D, direto no navegador.

**Abrir a página:** https://vanderjohnny.github.io/rocket-engine/

- **Motor:** ligue, mude a potência, incline o motor, suba a altitude e veja as bombas por dentro.
- **Montagem:** 22 passos do motor e 13 do foguete, com a função, o material e o encaixe de cada peça.
- **Foguete:** foguete completo em escala, com lançamento, separação dos estágios e comparação de tamanhos.

## Mudar a página

Os textos das peças ficam em `src/textos.js`. A página pronta fica em `docs`.

```
npm install
npm start        # abre em http://localhost:8000
npm run build    # atualiza docs/app.js
```

## Sobre o modelo

Modelo didático inspirado no Raptor e na Starship, com valores aproximados. Não serve como referência de engenharia e não tem ligação com a SpaceX.

Feito com [three.js](https://threejs.org) (licença MIT) e a fonte Archivo (licença SIL Open Font). Modelo criado no Blender.

Criado por [Alexandre Guerra](https://www.instagram.com/alexandreguerrra/).
