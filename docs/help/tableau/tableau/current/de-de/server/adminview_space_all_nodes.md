---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89b788ca80edd3f542e4b5a3ebadd5091ac41c38e9eca8c391dc9d4f7b070c73
title: Server-Festplattenspeicher
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server/de-de/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3553dc5490a98cecca7e5f575fa5b44a2b63e9705ef0b8f8ac6048d76fb1c626
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Zum Hauptinhalt springen](#main-content)

# Server-Festplattenspeicher

**Hinweis:** Diese Ansicht ist nur für Serveradministratoren verfügbar. Für den Zugriff auf Serveransichten in Bereitstellungen mit mehreren Sites klicken Sie auf das Menü "Site", und wählen Sie dann **Alle Sites verwalten** aus. Weitere Informationen zum Navigieren zu Verwaltungsansichten finden Sie unter [Verwaltungsansichten](https://help.tableau.com/current/server/de-de/adminview.htm) .

In der Ansicht "Server-Festplattenspeicher" können Sie sehen, wie viel Festplattenspeicherplatz auf den Computern, auf denen Tableau Server ausgeführt ist, belegt ist. Der Begriff Festplattenspeicher bezieht sich hier nur auf die Partition, in der Tableau Server installiert ist. Sie können diese Ansicht auch verwenden, um plötzliche Änderungen in der Festplattenspeicherauslastung zu erkennen.

In dieser Ansicht wird die Nutzung des Festplattenplatzes als GB-Dezimalwert angezeigt. Wenn das Betriebssystem Ihrer Tableau Server-Computer den Wert mit binärer GB-Zahl meldet, können die Angaben voneinander abweichen.

Bei einer verteilten Installation werden in der Ansicht Informationen zu jedem Computer im Cluster angezeigt.

![Das Balkendiagramm zeigt die neueste Festplattenspeichernutzung, während ein Liniendiagramm die freie Festplattenspeichernutzung in Gigabyte im letzten Monat für fünf verschiedene Server zeigt.](/tableau/current/de-de/server/de-de/Img/adminview_space_all_nodes.png)

Die Ansicht "Server-Festplattenspeicher" beinhaltet zwei Diagramme:

- **Wie sieht die aktuelle Festplattenspeicherauslastung aus?** – Dieses Diagramm zeigt die Festplattenspeicherauslastung der letzten 30 Tage in Gigabyte und als Prozentwert an. Festplattenspeicher bezieht sich hierbei nur auf die Partition, in der Tableau Server installiert ist.
- **Wie sieht der Trend in Bezug auf den freien Festplattenspeicher im letzten Monat aus?** – Dieses Diagramm zeigt die Änderungen in der Festplattenspeicherauslastung im Verlauf des letzten Monats an. Ziehen Sie den Mauszeiger auf eine Linie, um den genauen Wert für den freien Festplattenspeicher zu einem bestimmten Zeitpunkt zu erhalten.

Wenn nur noch wenig Festplattenspeicher in Tableau Server verfügbar ist, können Sie Dateien entfernen, um Speicherplatz freizugeben.

Weitere Informationen finden Sie unter [Problembehebung bei der Datenträgerspeichernutzung auf Tableau Server-Knoten](https://help.tableau.com/current/server/de-de/trouble_disk_space.htm).

**Tipp:** Sie können sich von Tableau Server benachrichtigen lassen, wenn der freie verfügbare Festplattenspeicherplatz unter einen von Ihnen festgelegten Schwellenwert fällt. Weitere Informationen finden Sie unter [Konfigurieren von Serverereignisbenachrichtigungen](https://help.tableau.com/current/server/de-de/email.htm).