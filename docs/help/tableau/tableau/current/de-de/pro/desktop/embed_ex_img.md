---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 707f4bc47e293f677d63ff601df513245d5dc7c0472eb0c0e6a1c467fabdfc10
title: Eingebettete Bilder von Tableau Server-Ansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf20797c111c8e9239a11f287db0a7e0b7726e28a10c3a2e2e6a1374a8e5de0b
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Eingebettete Bilder von Tableau Server-Ansichten

Sie können Ansichten nicht nur in ein `<script>` oder `<iframe>`\-Tag einbetten, sondern können eine Ansicht auch als Bild einbetten. Eine als Bild eingebettete Ansicht ist nicht interaktiv, sie wird jedoch jedes Mal aktualisiert, wenn die gesamte Seite geladen wird, und zeigt die neuesten Daten an.

**Hinweis:** Dieser Ansatz funktioniert nur dann, wenn Benutzer, die auf das eingebettete Bild zugreifen, ebenfalls eine aktive Webbrowsersitzung mit Tableau Server ausführen und automatisch über Active Directory angemeldet werden.

1. Navigieren zu der Seite, in die Sie das Bild einbetten möchten.
2. Bearbeiten Sie die Seite und fügen Sie ein `<img>` -Tag hinzu, dessen Quelle die URL ist, die Sie erhalten, wenn Sie in einer Ansicht auf Freigeben und anschließend auf Link kopieren klicken. Beispiel:
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">