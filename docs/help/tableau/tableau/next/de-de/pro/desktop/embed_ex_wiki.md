---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b52c39ccc4189d44bae74134f409de02241f8f2be50c4d0a6e0264e0df62873e
title: Einbetten von Ansichten in Wikis
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c427d2e49cd85f6a913be1499ab3d89411185e39911cdf319a2b6655593cf63
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Einbetten von Ansichten in Wikis

Ansichten können Sie einfach in ein Wiki oder eine andere Webseite einbetten, indem Sie die Ansicht in ein `<iframe>`\-Tag einfügen.

1. Navigieren Sie zu dem Wiki, in das Sie eine Ansicht einbetten möchten.
2. Bearbeiten Sie die Seite und fügen Sie ein `<iframe>` hinzu, dessen Quelle die URL ist, die Sie erhalten, wenn Sie in einer Ansicht auf Freigeben und anschließend auf Link kopieren klicken. Beispiel:
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. Speichern Sie Ihre Änderungen.
    
    Wenn Sie Tableau Server verwenden und sowohl Tableau Server als auch das Wiki so konfiguriert sind, dass sie Active Directory zur automatischen Authentifizierung von Benutzern verwenden, können diese die Ansicht sofort sehen. Andernfalls werden die Benutzer aufgefordert, sich anzumelden, bevor sie die Ansicht sehen können.
    
    ![Eine Tableau-Anmeldeseite mit Feldern für Benutzernamen und Passwort.](/tableau/next/de-de/pro/desktop/de-de/Img/embedded14.png)