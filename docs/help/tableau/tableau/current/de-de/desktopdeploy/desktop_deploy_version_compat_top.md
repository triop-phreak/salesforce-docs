---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: baa8a7875306c70ac6ed6ba6b052355b91c371d892ee319ba686d71286201fce
title: Kompatibilität von Tableau-Versionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 669b321f7b5740e27d37b7242f43d28fecbfd35a7b2ff63b8ad52722a50df475
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Kompatibilität von Tableau-Versionen

Dieser Artikel beschreibt die verschiedenen Versionsnummernformate und wie Sie Ihre Versionsnummer finden können. Weitere Informationen finden Sie unter [Suchen und Lösen von Kompatibilitätsproblemen](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_compatibility.htm).

## Format der Versionsnummer

Von einem _Versions-Upgrade_ ist dann die Rede, wenn Tableau neue Funktionen anbietet und Aktualisierungen der Benutzeroberfläche für das Produkt verfügbar sind. Ein _Wartungs-Upgrade_ stellt sicher, dass das Produkt Sicherheitslücken schließt und Fehler behoben werden.

Ab 2022.3 folgen die Versionsnummern für Tableau Desktop und Tableau Server sowie Tableau Prep Builder der gleichen Reihenfolge.

In früheren Versionen folgten die Versionsnummern nicht derselben Reihenfolge. Beispiel:

|   | Beispiel für Versions-Upgrade | Beispiel für erste Wartungsversion |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop und Server | 2022.1 | 2022.1.1 |

Endgültige Produktversionen enthalten oftmals einige neue Funktionen und Aktualisierungen. Wenn Sie versuchen, Ihre aktualisierte Arbeitsmappe oder Ihr aktualisiertes Schema in einer vorherigen Version von Tableau Server zu veröffentlichen, in der diese Features nicht vorhanden sind, wird die Arbeitsmappe oder das Schema inkompatibel.

Bei _Wartungsversionen_ (dot-Versionen) kommt es nicht zu Kompatibilitätsproblemen (z. B. zwischen Tableau Desktop, Version 2022.2.1, und Tableau Desktop 2022.2.2 oder Tableau Desktop 2022.1.4 und Tableau Server, Version 2022.1.7).

Es gibt eine Ausnahme. Tableau führt manchmal im Zuge eines Wartungsupdates einen neuen Connector-Support ein. Dies kann Kompatibilitätsprobleme zwischen Tableau Desktop und Tableau Server verursachen, sofern zwar für Tableau Desktop ein Upgrade vorgenommen wurde, nicht aber für Tableau Server.

## Ermitteln der Version

Sie können die installierte Haupt- und Nebenversion Ihres Tableau-Produkts ermitteln, indem Sie die Versionsnummer in der Benutzeroberfläche abrufen.

### Tableau Prep Builder

Um die Produktversion für Ihr Produkt zu finden, öffnen Sie Tableau Prep Builder und führen dann im oberen Menü einen der folgenden Schritte aus:

- **Windows**: Klicken Sie im oberen Menü auf Hilfe > Über Tableau Prep Builder oder Über Tableau Prep.
- **Mac**: Klicken Sie im oberen Menü auf Tableau Prep Builder > Über Tableau Prep Builder oder Tableau Prep > Über Tableau Prep.

### Tableau Prep Conductor

Tableau Prep Conductor wurde als Teil von Datenmanagement in Tableau Server-Version 2019.1 eingeführt. Zum Planen von Schemata für Tableau Server müssen Sie Tableau Server Version 2019.1 oder höher verwenden und Tableau Prep Conductor muss aktiviert sein.

### Tableau Desktop

Wenn Sie feststellen möchten, welche Version des Produkts Sie verwenden, gehen Sie – mit geöffnetem Tableau Desktop – wie folgt vor:

**Windows**

Wählen Sie im oberen Menü Hilfe > Über Tableau aus.

**Mac**

Wählen Sie im oberen Menü Tableau > Über Tableau aus.

### Tableau Server

Um Ihre Version von Tableau Server zu ermitteln, öffnen Sie Tableau Server in Ihrem Webbrowser. Klicken Sie in der oberen Menüleiste in der oberen rechten Ecke auf das Informationssymbol ![Ein Fragezeichen in einem Kreis.](/tableau/current/de-de/desktopdeploy/de-de/Img/prep_info_icon_server.png) und wählen Über Tableau Server aus. Daraufhin wird ein Dialogfeld geöffnet, in dem Sie erfahren, welche Version von Tableau Server Sie verwenden.

### Tableau Cloud

Um Ihre Version von Tableau Cloud zu ermitteln, öffnen Sie Tableau Cloud in Ihrem Webbrowser, Klicken Sie in der oberen Menüleiste auf das Informationssymbol in der oberen rechten Ecke und wählen Sie Info zu Tableau Cloud aus. Daraufhin wird ein Dialogfeld geöffnet, in dem Sie erfahren, welche Version von Tableau Cloud Sie verwenden.

Tableau Prep Conductor wurde als Teil von Datenmanagement in Tableau Cloud\-Version 2019.3 eingeführt. Zum Planen von Schemata für Tableau Cloud müssen Sie Tableau Cloud, Version 2019.3 oder höher, verwenden und Tableau Prep Conductor muss aktiviert sein.

## Andere Artikel in diesem Abschnitt