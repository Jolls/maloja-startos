import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '3.2.12:0',
  releaseNotes: {
    en_US:
      'Updates Maloja to 3.2.12, which fixes a cross-site scripting flaw in the manual scrobble search and blocks artwork downloads from reaching local network addresses.',
    es_ES:
      'Actualiza Maloja a 3.2.12, que corrige una vulnerabilidad de cross-site scripting en la búsqueda de scrobbles manuales e impide que las descargas de portadas lleguen a direcciones de la red local.',
    de_DE:
      'Aktualisiert Maloja auf 3.2.12. Behebt eine Cross-Site-Scripting-Lücke in der Suche für manuelle Scrobbles und verhindert, dass Cover-Downloads Adressen im lokalen Netzwerk erreichen.',
    pl_PL:
      'Aktualizuje Maloję do wersji 3.2.12, która naprawia lukę cross-site scripting w wyszukiwarce ręcznych scrobbli i blokuje pobieranie okładek z adresów sieci lokalnej.',
    fr_FR:
      'Met à jour Maloja vers 3.2.12, qui corrige une faille de cross-site scripting dans la recherche de scrobbles manuels et empêche les téléchargements de pochettes d’atteindre des adresses du réseau local.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
