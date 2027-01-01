# Cola de publicaciones de Bee Smart

La lee el flujo de n8n "Bee Smart · Publicar en redes". Esta rama no es parte de la web.
El repositorio es público: lo que se suba aquí se puede ver antes de que salga en redes.

Archivos en `medios/`, con minúsculas, números y guiones. Una entrada por red:

```json
{
  "id": "2027-01-11-noticia-1-ig",
  "cuenta": "ig",
  "tipo": "reel",
  "cuando": "2027-01-11T12:00:00-05:00",
  "aprobado": false,
  "ia": true,
  "video": "medios/semana-1/noticia-1.mp4",
  "texto": "Texto de la publicación"
}
```

- `cuenta`: ig (reel, historia, foto, carrusel), tt (video, fotos), li (video, foto, carrusel, texto), yt (short; lleva también `titulo` y `visibilidad`).
- `aprobado` pasa a `true` solo con el OK de HB.
- `ia`: `true` si lleva escenas o personas hechas con IA.
- Si pasan más de 6 horas de `cuando`, la pieza ya no sale sola.
