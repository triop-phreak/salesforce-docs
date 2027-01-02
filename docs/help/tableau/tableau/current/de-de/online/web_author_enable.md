---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4699d0d7bafe1e2987e7dfdf4bb42eb8de6e6c3dd0ca0efd602c06f0a0a1b21c
title: Festlegen des Zugriffs für die Webdokumenterstellung einer Site
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/de-de/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d33fb83e000a523d659005df9b3c881efe4ca8feb4cdd278ea509440838646a
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen des Zugriffs/der Funktionen für die Webdokumenterstellung einer Site

Tableau Server-Administratoren können auf Site-Ebene angeben, ob Benutzer veröffentlichte Ansichten in der Webumgebung bearbeiten und andere Funktionen für die Webdokumentenerstellung konfigurieren dürfen.

Standardmäßig ist die Funktion zur Webdokumenterstellung für alle Sites aktiviert. Benutzer, denen die Funktion Webbearbeitung zur Verfügung steht, können Arbeitsmappen direkt auf dem Server bearbeiten. Deaktivieren Sie die Webdokumenterstellung, wenn Sie möchten, dass Benutzer veröffentlichte Arbeitsmappen zwar anzeigen und mit ihnen interagieren können, an den zentralen Informationen jedoch keine Änderungen vorgenommen werden sollen.

In den folgenden Schritten wird beschrieben, wie Sie die Webdokumentenerstellung und andere zugehörige Funktionen für eine gesamte Site festlegen. Wenn Sie im Detail steuern möchten, welche Benutzer die Webbearbeitung nutzen können, können Sie dafür auf Projekte, Gruppen und Berechtigungen zurückgreifen. Siehe [Festlegen von Berechtigungen für die Webbearbeitung, das Speichern und das Herunterladen von Inhalt](https://help.tableau.com/current/server/de-de/web_author_who.htm).

Informationen zum Aktivieren der Schemaerstellung im Internet finden Sie unter [Erstellen von und Interagieren mit Schemata im Internet](https://help.tableau.com/current/server/de-de/web_author_flows.htm).

## Aktivieren oder Deaktivieren der Webdokumenterstellung für eine Site

**Hinweis:** Diese Einstellung ist derzeit nur für Tableau Server verfügbar. Die Webdokumenterstellung für Tableau Cloud ist aktiviert und kann nicht deaktiviert werden.

1. Melden Sie sich in einem Webbrowser als Administrator an und rufen Sie die Site auf, für die Sie die Webdokumenterstellung aktivieren möchten. Klicken Sie auf dieser Site auf Einstellungen.
2. Wählen Sie im Abschnitt **Webdokumenterstellung** Arbeitsmappen aus. Aktivieren Sie die Funktion und ermöglichen Sie Ihren Benutzern das Bearbeiten von Arbeitsmappen in ihrem Browser.
    
    Entfernen Sie das Häkchen aus dem Kontrollkästchen, um die Webdokumenterstellung für diese Site zu deaktivieren.
    
    ![Ansichten auf Ihrer Site für die Bearbeitung sperren](/tableau/current/de-de/online/de-de/Img/web_author_disable4.png)
3. Wenn sich Ihre Site bereits in Produktion befindet und die Änderung unmittelbar angewandt werden soll, starten Sie den Server neu.
    
    Andernfalls wird die Änderung nach Ablauf des Sitzungscache des Servers oder bei erneuter Anmeldung nach einer Abmeldung wirksam.

### Hinweise

- Wenn Sie die Webdokumenterstellung aktivieren, stellen Sie sicher, dass die Berechtigungsregel für einen Benutzer oder eine Gruppe in den entsprechenden Arbeitsmappen oder Ansichten die **Webbearbeitung** gestattet.
- Wenn Sie die Webdokumenterstellung für eine Produktions-Site deaktivieren und den letzten Schritt, d. h. den Neustart des Servers, nicht ausführen, haben Benutzer unter Umständen bis zum Ablauf ihrer Sitzung oder dem eigenständigen Abmelden weiterhin die Möglichkeit, ihre Berechtigungen für die Webdokumenterstellung zu nutzen.

## Anzeigen, welche Sites Webdokumenterstellung erlauben

Um zu prüfen, welche Sites die Webdokumenterstellung erlauben, wählen Sie im Menü zur Site-Auswahl oben die Option Alle Sites verwaltenaus und wechseln anschließend auf die Seite Sites.

![Auf der Seite „Sites“ wird angezeigt, auf welchen Sites die Webdokumenterstellung zugelassen ist.](/tableau/current/de-de/online/de-de/Img/web_author_disable3.png)

## Datenbankübergreifende Verknüpfungen

Um die Leistung bei datenbankübergreifenden Verknüpfungen zu verbessern, entscheidet Tableau jetzt standardmäßig, ob Verknüpfungen mithilfe von Hyper innerhalb von Tableau durchgeführt oder Daten als temporäre Tabelle in die verbundene Live-Datenbank verschoben und die Verknüpfungen dort durchgeführt werden sollen.

Die Option in den Einstellungen zum Konfigurieren datenbankübergreifender Verknüpfungen für jede Site ist zwar noch sichtbar, die Standardeinstellung kann aber nicht mehr geändert werden.

![Einstellung für datenbankübergreifende Verknüpfungen mit Optionen, in denen angegeben werden kann, ob Verknüpfungen immer in der Datenbank erstellt werden sollen oder ob Tableau entscheiden soll, wo die Verknüpfung erfolgen soll.](/tableau/current/de-de/online/de-de/Img/cross_database_join_web_setting.png)

Weitere Informationen finden Sie unter [Leistungsverbesserung für datenbankübergreifende Verknüpfungen](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm#cross_dbase_joins_perf).