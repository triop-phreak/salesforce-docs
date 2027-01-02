---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eacf18013cda839a51119d6648ad4dd5048f1a503267b20cd7c3f163be89cd85
title: Stoppen Sie den Tableau-Server-Computer oder starten Sie ihn neu
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server/de-de/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 497157dd62c1567a906250eb975b1e669defefa6ad93d66715976104e7015bec
description: Stop or restart the computer running Tableau Server safely.
---
[Zum Hauptinhalt springen](#main-content)

# Stoppen Sie den Tableau-Server-Computer oder starten Sie ihn neu

Als Best Practice sollten Sie Tableau Server _immer_ stoppen, bevor Sie den Computer, auf dem es läuft, ausschalten oder neu starten. Dies gilt unabhängig davon, ob Sie Tableau auf virtuellen Maschinen (VMs) oder auf dedizierter Hardware ausführen. Sie sollten einen Computer niemals ausschalten, ohne zuvor Tableau Server anzuhalten. Das Herunterfahren des Computers, während Tableau ausgeführt wird, kann Probleme beim Neustart von Tableau Server verursachen und zu unerwarteten Ergebnissen führen.

Führen Sie aus Sicherheitsgründen diese Schritte aus, unabhängig davon, ob Sie einen skriptgesteuerten Prozess zum Herunterfahren Ihrer Systeme haben oder Ihre Computer manuell herunterfahren:

1. Beenden Sie Tableau Server.
    
    Sie können dies entweder von der Befehlszeile aus mit dem Befehl `[tsm stop](https://help.tableau.com/current/server/de-de/cli_stop_tsm.htm)`, oder über die TSM Web-Benutzeroberfläche tun, indem Sie auf Tableau-Server läuft klicken und dann Tableau-Server anhalten wählen.
    
    **Hinweis:** Einige TSM-Prozesse werden weiterlaufen, auch wenn Sie Tableau Server stoppen. Das ist normal und Sie können fortfahren und Ihren Computer anhalten. Die laufenden Dienste sind so konzipiert, dass sie sich selbst ausschalten, wenn der Computer angehalten wird.
2. Sobald Tableau angehalten wurde, halten Sie Ihren Computer an.
3. Wenn Sie bereit sind, starten Sie Ihren Computer neu. Dies kann vorkommen, nachdem Sie die geplante Wartung abgeschlossen haben oder nachdem Sie den Computer für längere Zeit ausgeschaltet haben.
4. Starten Sie Tableau Server.
    
    Sie können dies entweder über die Befehlszeile, mit dem Befehl `[tsm start](https://help.tableau.com/current/server/de-de/cli_start_tsm.htm)`, oder über die TSM Web-Benutzeroberfläche tun, indem Sie auf Tableau-Server angehalten klicken und Tableau-Server starten wählen.
    
    TSM wird automatisch gestartet, wenn der Computer gestartet wird, so dass Sie tsm-Befehle ausführen können, obwohl der Tableau-Server gestoppt ist.