---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9c1364096a5fabc11faf0a6b4296cdd6e5e5193f771c8b2f942b7831d46a1fd
title: Formatanimationen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/formatting_animations.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/formatting_animations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3abacc97ca58a87abeb530168b9a65d36e34ea0031f2e8ac6d7f29c9f06a4ce1
description: Format animations to highlight changing patterns and transitions in visualizations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Formatanimationen

Animieren Sie Visualisierungen, um wechselnde Muster in Ihren Daten besser hervorzuheben, Spitzen und Ausreißer aufzudecken und zu sehen, wie sich Datenpunkte gruppieren und trennen.

Animationen bieten einen visuellen Übergang zwischen Filter-, Sortier- und Zoom-Einstellungen, verschiedenen Seiten und Änderungen an Filter-, Parameter- und Satzaktionen. Wenn Visualisierungen als Reaktion auf diese Änderungen animiert werden, können Betrachter deutlicher erkennen, wie sich Daten unterscheiden, was ihnen dabei hilft, fundiertere Entscheidungen zu treffen.

## Grundlegendes zu gleichzeitigen und sequenziellen Animationen

Wenn Sie Animationen erstellen, können Sie zwischen zwei verschiedenen Stilen wählen: gleichzeitig oder sequenziell. Hier sind Beispiele für jeden Typ.

### Gleichzeitige Animationen

Die standardmäßig gleichzeitigen Animationen sind schneller und funktionieren gut, wenn Wertänderungen in einfacheren Diagrammen und Dashboards angezeigt werden.

![Eine Tableau-Animation.](/tableau/current/de-de/public/desktop/de-de/Img/animations.gif)  
Klicken Sie zur erneuten Wiedergabe der Animation auf das Bild oben.

### Sequenzielle Animationen

Sequenzielle Animationen nehmen mehr Zeit in Anspruch, machen komplexe Änderungen jedoch klarer, indem sie Schritt für Schritt präsentiert werden.

![Eine sequenzielle Animation.](/tableau/current/de-de/public/desktop/de-de/Img/animations_sequential.gif)  
Klicken Sie zur erneuten Wiedergabe der Animation auf das Bild oben.

## Animieren von Visualisierungen in einer Arbeitsmappe

Wenn Sie eine neue Arbeitsmappe erstellen, aktiviert Tableau standardmäßig Animationen für Ihre Visualisierung. Sie können Animationen auf Benutzer- und Arbeitsmappenebene aktivieren oder deaktivieren.  

1. Wählen Sie Format > Animationen aus.
2. Wenn Sie jedes Blatt animieren möchten, klicken Sie unter Arbeitsmappenstandard auf Ein. Gehen Sie dann wie folgt vor:
    - Wählen Sie für Dauer eine Voreinstellung aus, oder geben Sie eine benutzerdefinierte Dauer von bis zu 10 Sekunden an.
    - Wählen Sie für Stil die Option Gleichzeitig aus, um alle Animationen gleichzeitig oder sequenziell wiederzugeben, um Markierungen auszublenden, sie zu verschieben und zu sortieren und sie dann einzublenden.
3. Um die Standardwerte der Arbeitsmappe für ein bestimmtes Blatt zu überschreiben, ändern Sie die Einstellungen unter Ausgewählte Blätter.
    
    **Hinweis:** Im Abschnitt "Ausgewählte Blätter" gibt "(Standard)" eine Einstellung an, welche die zugehörige Einstellung "Arbeitsmappenstandard" automatisch berücksichtigt.
    
    ![Animationsbereich mit Optionen zum Konfigurieren von Animationen auf Arbeitsmappen- oder Blattebene.](/tableau/current/de-de/public/desktop/de-de/Img/animations_pane.png)

Klicken Sie auf die Schaltfläche Wiedergabe in der Symbolleiste, um eine Animation wiederzugeben. Über die Schaltfläche Wiedergabe können Sie auch die Geschwindigkeit wählen, mit der die Animation wiedergegeben wird: aktuelle Geschwindigkeit, 2-fache Geschwindigkeit oder 1/2 Geschwindigkeit.

![Dropdown-Menü für die Wiedergabetaste zum Auswählen der Wiedergabegeschwindigkeit](/tableau/current/de-de/public/desktop/de-de/Img/replay_speed.png)

## Zurücksetzen der Animationseinstellungen für eine Arbeitsmappe

Sie können Animationen zurücksetzen, um eine gesamte Arbeitsmappe auf die Standardanimationseinstellungen zurückzusetzen. Beachten Sie, dass Animationen dadurch standardmäßig deaktiviert werden.

1. Wählen Sie Format > Animationen aus.
2. Klicken Sie mittig im Bereich Animationen auf Alle Blätter zurücksetzen.

## Vollständiges Deaktivieren sämtlicher Animationen

Wenn Sie eine neue Arbeitsmappe erstellen, sind die Animationen standardmäßig aktiviert. Wenn Animationen beim Anzeigen von Visualisierungen stören, können Sie sie vollständig deaktivieren, damit sie niemals wiedergegeben werden. (Dies ist keine systemweite Einstellung, d. h., jeder Benutzer muss sie separat anwenden.)

- Wählen Sie in Tableau Desktop Hilfe > Einstellungen und Leistung aus, und deaktivieren Sie Animationen aktivieren.
- Klicken Sie in Tableau Cloud oder Tableau Server in der oberen rechten Ecke des Browsers auf Ihr Profilbild oder auf Ihre Initialen, und wählen Sie Eigene Kontoeinstellungen aus. Scrollen Sie dann nach unten zum Ende der Seite, deaktivieren Sie die Option Animationen aktivieren, und klicken Sie auf Änderungen speichern.

**Hinweis:** Wenn Animationen deaktiviert sind, können Sie im Erstellungsmodus weiterhin Format > Animationen auswählen und Einstellungen anpassen. Diese haben jedoch keine Auswirkung.

## Formatieren von Dezimalzahlen für Achsenanimationen

Wenn die Anzahl der Dezimalstellen für eine Kennzahl auf den Standardwert eingestellt ist, kann die Anzahl der Dezimalstellen, die während der Achsenanimation angezeigt werden, während der Achsenanimation schwanken. Um dies zu vermeiden, formatieren Sie die Anzahl der Dezimalstellen, die für eine Kennzahl angezeigt wird. Weitere Informationen finden Sie unter [Formatieren von Zahlen und Nullwerten](https://help.tableau.com/current/pro/desktop/de-de/formatting_specific_numbers.htm).

## Gründe für nicht wiedergegebene Animationen

### Rendern auf dem Server

Animationen werden nicht wiedergegeben, wenn eine Visualisierung vom Server gerendert wurde. Mit den folgenden Techniken können Sie sicherstellen, dass die Visualisierungen auf einem Client-Computer oder Mobilgerät gerendert werden:

- Wenn Sie Visualisierungsautor sind, sollten Sie die [Visualisierungskomplexität reduzieren](https://help.tableau.com/current/pro/desktop/de-de/perf_visualization.htm).
- Wenn Sie Tableau Server-Administrator sind, sollten Sie den [Komplexitätsschwellenwert für das clientseitige Rendering erhöhen](https://help.tableau.com/current/server/de-de/browser_rendering.htm).

**Hinweis:** Auf Computern mit geringerer Rechenleistung können Animationen abgehackt erscheinen. Benutzer können jedoch weiterhin mit Visualisierungen interagieren, ohne dass es zu Verzögerungen bei der Reaktionsfähigkeit kommt.

### Nicht unterstützte Browser und Features

Animationen werden von allen Webbrowsern außer Internet Explorer unterstützt.

Die folgenden Tableau-Features werden nicht animiert:

- Karten, Polygone und Dichtemarkierungen in Webbrowsern
- Kreis- und Textmarkierungen
- Kopfzeilen
- Prognosen, Trends und Referenzlinien
- Seitenverlaufspfade (Wenn eine Visualisierung diese enthält, deaktivieren Sie Animationen, um ein unerwartetes Verhalten zu vermeiden.)