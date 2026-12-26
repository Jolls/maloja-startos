import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.2.13:0',
  releaseNotes: {
    en_US:
      'Updates Maloja to 3.2.13, which generates scrobbler session keys with a secure random source and stops failed logins with fake tokens from blocking real ones.',
    es_ES:
      'Actualiza Maloja a 3.2.13, que genera las claves de sesión de los scrobblers con una fuente aleatoria segura e impide que los inicios de sesión fallidos con tokens falsos bloqueen los legítimos.',
    de_DE:
      'Aktualisiert Maloja auf 3.2.13. Erzeugt Sitzungsschlüssel für Scrobbler mit einer sicheren Zufallsquelle und verhindert, dass fehlgeschlagene Anmeldungen mit gefälschten Tokens echte blockieren.',
    pl_PL:
      'Aktualizuje Maloję do wersji 3.2.13, która generuje klucze sesji scrobblerów za pomocą bezpiecznego źródła losowości i sprawia, że nieudane logowania z fałszywymi tokenami nie blokują prawdziwych.',
    fr_FR:
      'Met à jour Maloja vers 3.2.13, qui génère les clés de session des scrobblers avec une source aléatoire sûre et empêche les connexions échouées avec de faux jetons de bloquer les vraies.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
