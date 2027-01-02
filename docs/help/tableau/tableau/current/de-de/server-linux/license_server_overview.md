---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1065703bba3d297c6e842b046006deff6d3a800d31c1fac48d7b67ed5daddcea
title: Lizenzierung – Übersicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/license_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/license_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7e9530591fbb84c3fb757f1865be5c4be64936b52045f4f00e588dc9bfb6c6f
description: Overview of Tableau Server licensing, activation, and deactivation.
---
[Zum Hauptinhalt springen](#main-content)

# Lizenzierung – Übersicht

Eine wichtige Verwaltungsrolle in einer Tableau Server-Bereitstellung ist der Tableau-Portaladministrator. Der Portaladministrator verwaltet die Lizenzierung und die zugehörigen Schlüssel für die Tableau-Bereitstellung. Als Portaladministrator besteht der erste Schritt darin, Lizenzen im [Tableau-Kundenportal](http://customer.tableausoftware.com/) zu erwerben. Wenn Sie Lizenzen erwerben, gibt das Portal entsprechende Produktschlüssel zurück. Rufen Sie zum Verlängern Ihrer Lizenz die Webseite zu den [Tableau-Verlängerungen](https://www.tableau.com/de-de/support/renew) auf.

Tableau verfügt über eine Reihe von Produkten (Desktop, Server, Prep Builder usw.). Jedes Tableau-Produkt erfordert, dass Sie Lizenzen aktivieren, indem Sie die Tableau-Software mit den Produktschlüsseln aktualisieren, die im Tableau-Kundenportal erworben und gespeichert werden. Es ist wichtig, dass Sie als Administrator, der mit der Aktivierung von Tableau-Lizenzen beauftragt ist, die Beziehung zwischen Lizenzen und Schlüsseln verstehen. Siehe [Grundlegendes zu Lizenzmodellen und Produktschlüsseln](https://help.tableau.com/current/server-linux/de-de/license_product_keys.htm).

## Aktivierung

Bei der Aktivierung werden Tableau-Produktschlüssel in Tableau Server hochgeladen und gespeichert. Dieser Vorgang wird mit Tableau Services Manager (TSM) durchgeführt. Das TSM-Tool nimmt Änderungen am lokalen Betriebssystem und Dateisystem vor und setzt daher administrativen Zugriff auf den lokalen Computer voraus. Ein TSM-Administrator benötigt andere Berechtigungen und Zugriffsrechte als ein Tableau Server-Administrator. Hierbei handelt es sich um die administrative Rolle für die tägliche Ausführung der Tableau Server-Aufgaben. Dazu zählen beispielsweise das Hinzufügen von Benutzern, Sites sowie das Verwalten von Projekten und Berechtigungen usw. Weitere Informationen über die verschiedenen administrativen Tableau Server-Rollen finden Sie im Thema über die [Verwaltungsrollen](https://help.tableau.com/current/server-linux/de-de/admin.htm#Admin).

In den folgenden Themen wird beschrieben, wie eine Verbindung mit TSM hergestellt wird:

- [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server-linux/de-de/sign_in_tsm.htm).
- [tsm-Befehlszeilenreferenz](https://help.tableau.com/current/server-linux/de-de/tsm.htm)

### Online-Aktivierung

Wenn Ihre Tableau Server-Installation mit dem Internet verbunden ist, sollten Sie die standardmäßige Online-Aktivierungsmethode verwenden.

- Informationen zur Aktivierung während des Installationsvorgangs finden Sie unter [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate.htm).
- Informationen zum Aktivieren von Produktschlüsseln nach der Aktualisierung Ihres Abonnements finden Sie unter [Aktualisieren des Ablaufdatums und der Attribute für den Produktschlüssel](https://help.tableau.com/current/server-linux/de-de/license_refresh.htm).
- Informationen zum Aktivieren von Produktschlüsseln nach dem Hinzufügen erworbener neuer Features oder Benutzerlizenzen finden Sie unter [Erweitern der Kapazität von Tableau Server](https://help.tableau.com/current/server-linux/de-de/capacity_add.htm).

### Offline-Aktivierung

Wenn Tableau Server in einer Offline-Umgebung ausgeführt wird, in welcher der Zugriff auf die Tableau-Lizenzserver im Internet nicht möglich ist, müssen Sie Lizenzen gemäß dem Offline-Aktivierungsprozess von Tableau aktivieren:

- Informationen zur Offline-Aktivierung finden Sie unter [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate_off.htm).
- Informationen zum Deaktivieren eines Produktschlüssels, den Sie mithilfe der Offline-Aktivierung aktiviert haben, finden Sie unter [Offline-Deaktivieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/deactivate_off.htm).

### Verlorene Aktivierung

In einigen Fällen können Lizenzaktivierungen fehlschlagen, nachdem die Lizenz aktiviert wurde. Diese Fehler können aufgrund von Verbindungsfehlern mit lokalen Prozessen auftreten oder wenn eine Änderung an der VM oder der Hardwarekonfiguration stattgefunden hat. Beispielsweise können Proxyänderungen, Portblockierungen, Netzwerkänderungen oder das Ändern einer Computerhardware dazu führen, dass die Lizenzierungsaktivierung fehlschlägt. Wenn Tableau Server nicht in der Lage ist, die Lizenz zu überprüfen, kann der Betrieb unterbrochen werden, woraufhin sich der Server in einem "nicht lizenzierten" Zustand befindet.

Führen Sie `tsm licenses list` und `tsm status -v` aus, um die Produktschlüssel und den Tableau Server-Lizenzstatus anzuzeigen.

Abhängig vom nicht verifizierten Produktschlüssel kann Tableau Server in einem verschlechterten Zustand ausgeführt werden, bis der Produktschlüssel einen gültigen Zustand aufweist. Entsprechende Informationen finden Sie unter [Fehlerbehebung bei der Lizenzierung](https://help.tableau.com/current/server-linux/de-de/unlicensed.htm).

### Deaktivieren

Sie können den gleichen Tableau Server-Produktschlüssel in bis zu drei Umgebungen aktivieren. So können Sie Tableau Server (z. B. in Versuchs- oder QA-Umgebungen) testen und Tableau in der Produktion verwenden. Um die Zahl der Aktivierungen zu maximieren, sollten Sie den Produktschlüssel deaktivieren, wenn Sie Tableau Server von einem Computer entfernen oder eine VM herunterfahren, sofern Sie Tableau nicht auf demselben Computer neu installieren möchten. Dadurch haben Sie die Möglichkeit, die Aktivierung auf einem anderen Computer zu verwenden. Wenn Sie beispielsweise Tableau Server von einem Computer auf einen anderen verschieben, deaktivieren Sie den Produktschlüssel und entfernen Sie dann Tableau von dem ursprünglichen Computer. Wenn Sie Tableau auf dem neuen Computer installieren, können Sie den Schlüssel ohne Konflikte aktivieren. Wenn Sie Tableau Server entfernen, um es auf demselben Computer neu zu installieren, müssen Sie den Schlüssel nicht deaktivieren. Tableau verwendet den Schlüssel bei der Neuinstallation, sofern nicht der Befehl "obliterate" mit der Option "-l" ausgeführt wurde.

Entsprechende Informationen finden Sie im Thema über das [Deaktivieren eines Produktschlüssels](https://help.tableau.com/current/server-linux/de-de/license_deactivate.htm).

### Tableau Server-Lizenzierung und virtuelle Maschinen (VMs)

Wenn Sie Tableau Server auf VMs ausführen, sowohl lokal als auch in der Cloud, beachten Sie das Potenzial für Komplikationen im Zusammenhang mit der Lizenzierung. Wenn Sie nur ein Upgrade von Tableau Server auf VM durchführen, müssen Sie keine zusätzlichen Maßnahmen im Zusammenhang mit der Lizenzierung ergreifen. Wenn Sie den virtuellen Computer klonen möchten, um eine neue Produktions- oder Testumgebung für das Upgrade zu erstellen, müssen Sie vor dem Klonen jegliche Tableau Server-Lizenzen deaktivieren. Wenn Sie dies nicht vornehmen, verfügt die neue VM-Umgebung über nicht vertrauenswürdige Lizenzen, und alle Versuche, Tableau Server zu aktualisieren oder zu starten, schlagen fehl. Wenn Sie versuchen, die Produktschlüssel auf der neuen VM zu aktivieren, kann es ebenfalls sein, dass Sie die maximale Anzahl von Aktivierungen für die Lizenzen erreichen.

Um Probleme mit der Lizenzierung von VMs zu vermeiden, deaktivieren Sie alle Tableau-Lizenzen, bevor Sie VM klonen oder dauerhaft herunterfahren.

## Login-basierte Lizenzverwaltung

Mit der Login-basierten Lizenzverwaltung können Sie die Lizenzierung für Benutzer mit Creator-Rollen auf Tableau Server und Tableau Cloud verwalten. Benutzer mit Explorer- oder Viewer-Rolle können diese Funktion nicht verwenden. Wenn Sie rollenbasierte Abonnements mit Tableau Server oder Tableau Cloud verwenden, können Sie die Lizenzverwaltung mittels Login-basierter Lizenzverwaltung vereinfachen, damit Sie keine separaten Produktschlüssel für Tableau Desktop und Tableau Prep Builder mehr benötigen. Sie müssen nur einen oder mehrere Produktschlüssel für lokale Tableau Server verwalten, oder im Fall von Tableau Cloud brauchen Sie gar keine Produktschlüssel zu verwalten.

Siehe [Login-basierte Lizenzverwaltung](https://help.tableau.com/current/server-linux/de-de/license_lblm.htm).

## Hinzufügen von Benutzern

Jeder Benutzer, der auf Tableau Server-Ressourcen zugreift, muss lizenziert sein.

- Informationen zu Benutzerrollen und zur Lizenzierung finden Sie unter [Grundlegendes zu Lizenzmodellen und Produktschlüsseln](https://help.tableau.com/current/server-linux/de-de/license_product_keys.htm).
- Informationen zum Hinzufügen von Benutzern finden Sie unter [Hinzufügen von Benutzern zu Tableau Server](https://help.tableau.com/current/server-linux/de-de/users_add.htm).
- Informationen zum Aktivieren von Produktschlüsseln nach dem Hinzufügen erworbener neuer Benutzerlizenzen finden Sie unter [Erweitern der Kapazität von Tableau Server](https://help.tableau.com/current/server-linux/de-de/capacity_add.htm).