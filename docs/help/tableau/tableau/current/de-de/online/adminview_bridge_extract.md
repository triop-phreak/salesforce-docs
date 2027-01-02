---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 808581becb634a3f06452e38834dcb69b4a51c3810d70e25d25c3a2fa0c66966
title: Bridge-Extrakte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/de-de/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3d8893ab776870ffd34fd0f5afb062ae82585970b506d390589b5e5742c999e
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Bridge-Extrakte

Die Verwaltungsansicht Bridge-Extrakte erfasst die Aktualisierungsaktivitäten von Tableau Bridge der vergangenen 30 Tage.

![Ein Liniendiagramm zeigt die Extraktaktualisierungen im Zeitverlauf an. Dazu kommt ein zweites Diagramm, das die Anzahl der Extraktfehler nach Ursache angibt.](/tableau/current/de-de/online/de-de/Img/adminview_bridge_extracts.png)

Diese vorkonfigurierte Verwaltungsansicht kann Site-Administratoren dabei helfen, die folgenden Fragen zu beantworten, die sie möglicherweise zu Aktualisierungen haben, die einer oder alle einer Site zugewiesenen Bridge-Clients durchgeführt haben:

- **Fehlerrate:** Wie häufig sind Aktualisierungen erfolgreich bzw. fehlerhaft? Woran liegt es, wenn Aktualisierungen fehlerhaft sind?
- **Gestellte Anfragen:** Wie viele Aktualisierungen sind geplant?
- **Vergangene Zeit:** Wie lange dauern Aktualisierungen?
- **Sättigung:** Wie ausgelastet sind die einzelnen Clients?

Sie können die Ansicht nach dem Clientnamen, dem Erstellungsdatum der Extrakt-Datenquelle, dem Extrakt-Datenquellennamen und der Dauer der Aktualisierung filtern.

### Hinweise zu dieser Ansicht

- Wenn keine Daten in der Admin-Ansicht angezeigt werden, stellen Sie sicher, dass Sie über einen Bridge-Client verfügen, der mit Ihrer Site verknüpft ist. Alternativ können Sie den Wert für den Filter "Extrakt erstellt" in der rechten oberen Ecke der Ansicht ändern.
- Wenn die zeitdauerbasierten Daten, die Sie erwartet haben, in der Ansicht nicht angezeigt werden, löschen Sie den Filter "Durchschn. Dauer der Aktualisierung (Sekunden)", indem Sie auf das Symbol "Alle Werte anzeigen" (![Ein Filtersymbol mit einer roten X-Markierung.](/tableau/current/de-de/online/de-de/Img/adminview_show_all_values.png) ) klicken.
- Fahren Sie in der Tabelle "Allgemeine Extraktaktualisierungsfehler" über die einzelnen Balken, um den Fehler und die Fehlerdetails anzuzeigen. Wenn dem Fehler mehr als eine Datenquelle zugeordnet ist, wird stattdessen ein Sternchen (\*) angezeigt.
- In einigen Fällen haben Daten über die _Bridge-Aufgaben für Extrakte_ eine fehlende Ansicht oder sind unvollständig. Dies liegt daran, dass die Ansicht bestimmte Aufträge, wie z. B. abgebrochene oder fehlgeschlagene Aufträge, nicht enthält. Verwenden Sie _Hintergrundaufgaben für Extrakte_, um extraktspezifische Aufgaben anzuzeigen.