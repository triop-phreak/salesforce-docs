---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47c400ccb5fc58e971fc1b56431191ad8c8b04059c18ecd38f3eab01dd3024bb
title: Aktualisieren von Tableau Desktop und Tableau Prep Builder
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_upgrade.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92da7a7b4cc5ee79f92e5337d2ac2832751796c6a7f1d62a313e6cc35dcd6ebb
description: Upgrade Tableau Desktop and Prep Builder to the latest release, with pre-upgrade considerations.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Tableau Desktop und Tableau Prep Builder

Tableau veröffentlicht regelmäßig neue Versionen von Tableau Desktop, Tableau Prep Builder und Tableau Desktop Public Edition. Um die neuen Funktionen sowie weitere Verbesserungen nutzen zu können, führen Sie ein Upgrade auf die aktuelle Version durch.

**Hinweis:** Verwenden Sie den [Tableau Versionsnavigator](https://public.tableau.com/shared/QP2M2N5HJ?:display_count=n&:origin=viz_share_link), um nach Features in Tableau Desktop, Server und Prep zu suchen oder um eine vollständige Liste der Features anzuzeigen, wenn Sie Ihre aktuelle Version von Tableau mit einer neueren Version vergleichen möchten.

## Vor dem Upgrade

- **Gibt es innerhalb Ihrer Organisation Benutzer mit umfassenden Rechten?** Ist dies der Fall, sollte die neue Version vor der Bereitstellung für die Benutzer installiert und getestet werden. Tableau führt ausführliche Tests für jede Version durch. Jede Umgebung ist jedoch einmalig, und daher ist ein Testlaufwerk immer empfehlenswert.
- **Verwendet Ihre Organisation auch Tableau Server?** Es kann zu Kompatibilitätsproblemen kommen, wenn Sie versuchen, Dateien zwischen verschiedenen Versionen von Tableau Desktop sowie zwischen Tableau Desktop und Tableau Server und Tableau Cloud auszutauschen. Stellen Sie sicher, dass die Version von Tableau Desktop, die Sie installieren, sowie nachfolgende Updates mit der verwendeten Tableau Server\-Version kompatibel sind. Sie können beispielsweise nicht von Tableau Server aus in Tableau Desktop veröffentlichen, wenn Sie eine Tableau Desktop\-Version verwenden, die neuer als Ihre Tableau Server\-Version ist. Weitere Informationen finden Sie unter [Kompatibilität von Tableau-Versionen](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_version_compat_top.htm).
- **Ist Ihre Organisation bereit, ein Upgrade für alle Arbeitsmappen durchzuführen?** Nach dem Installieren eines Versions-Upgrades wird für alle vorhandenen Arbeitsmappen, die Sie öffnen und dann in der neuen Version speichern, ein Upgrade vorgenommen. Danach können diese Arbeitsmappen (und neue Arbeitsmappen, die Sie mit der neuen Version erstellen) nur dann mit einer älteren Version von Tableau Desktop geöffnet werden, wenn Sie die Arbeitsmappe herabstufen. Weitere Informationen zur Versionskompatibilität und zum Downgrade von Arbeitsmappen finden Sie unter [Suchen und Lösen von Kompatibilitätsproblemen](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_compatibility.htm).
- **Ist Tableau Desktop für die Installation der neuesten Wartungsversion konfiguriert?** Tableau Desktop ist standardmäßig so konfiguriert, dass das letzte Wartungsupgrade (z. B. 2025.3.3) automatisch für Sie installiert wird, sofern diese Funktion nicht vom Administrator deaktiviert wurde.
- **Möchten Sie ältere Versionen behalten?** Mehrere Versionen von Tableau Desktop und Tableau Prep Builder können nebeneinander installiert werden. Die installierten Elemente, die von jeder Version gemeinsam genutzt werden (z. B. Dateitypaktionen, Registrierungseinträge usw.) sind nicht versioniert, sodass sie der zuletzt installierten Version des Produkts zugewiesen werden. Sie können jeweils nur eine Version von Tableau Desktop Public Edition installieren.
- **Möchten Sie die neueste Wartungsversion oder ein Versions-Upgrade installieren?** Tableau-Produkte werden nicht immer gleichzeitig veröffentlicht. Wenn Sie eine neue Version von Tableau Desktop installieren, müssen Sie sicherstellen, dass diese mit Tableau Server kompatibel ist. Weitere Informationen finden Sie unter [Kompatibilität von Tableau-Versionen](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_version_compat_top.htm#versionDiff).

So aktualisieren Sie:

- Laden Sie für Tableau Desktop und Tableau Prep Builder die Wartungs- oder Upgrade-Version herunter. Wechseln Sie zu der Seite [Downloads](http://www.tableau.com/de-de/support/esdalt), um die neuesten Versionen anzuzeigen.
- Gehen Sie für Tableau Desktop Public Edition zu [Tableau Public](https://www.tableau.com/de-de/products/public/download), um das neueste Installationsprogramm zu finden.
- Befolgen Sie die Installationsanweisungen unter [Installieren über die Benutzeroberfläche](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm) und [Installieren über die Befehlszeile](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm).
- Bei automatischen Produkt-Upgrades werden die Installationsprogramme in den Ordner `Downloads/TableauAutoUpdate` heruntergeladen. Wenn kein `Downloads`\-Ordner vorhanden ist, werden die Installationsprogramme in den Ordner `TEMP/TableauAutoUpdate` heruntergeladen.

## Wissenswertes über Versions-Upgrades

Informationen zu neuen Features, die in den letzten Versions-Upgrades hinzugefügt wurden, finden Sie im [Release-Navigator](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/shared/GYP3SDD2Z). Informationen zu gelösten Sicherheitsproblemen und behobenen Fehlern in einer Version sowie weitere Details finden Sie für alle Tableau-Produkte auf der Seite [Bekannte Probleme](https://issues.salesforce.com/).

### Änderungen an vorhandenen Arbeitsmappen und Datenquellen (nur Tableau Desktop)

Wenn Sie ein Upgrade auf eine neue Produktversion von Tableau Desktop vornehmen, sind die von Ihnen zuvor verwendeten Lesezeichen, Arbeitsmappen und Datenquellen (die sich im lokalen Tableau-Repository auf Ihrem Computer befinden) in der neuen Version weiterhin verfügbar. Weitere Informationen zum Tableau-Repository finden Sie unter [Dateien und Ordner](https://help.tableau.com/current/pro/desktop/de-de/help.htm#environ_filesandfolders.htm) in der Tableau Desktop-Hilfe. Alle aktuellen Arbeitsmappen, die Liste der letzten Verbindungen und alle Anpassungen, die Ihre Organisation am Entdeckungsbereich vorgenommen hat, werden automatisch importiert, wenn Sie Ihre neue Version von Tableau Desktop starten.

Nach dem Öffnen und Speichern einer Arbeitsmappe oder Datenquelle mit der aktualisierten Version von Tableau Desktop können Sie sie nicht mehr mit älteren Versionen öffnen. Stattdessen müssten Sie die Arbeitsmappe herabstufen, um sie zu öffnen.

**Hinweis:** Falls Sie am Testen der Tableau Software-Betaversion teilgenommen haben, verfügen Sie auch über eine Betaversion des Tableau-Repositorys. Das Beta-Repository steht weiterhin zur Verfügung, nachdem Sie die neue Hauptversion installiert haben, Tableau Desktop verwendet es jedoch nicht mehr. Um den Zugriff auf Ihre Beta-Arbeitsmappen in der neuen endgültigen Produktversion zu ermöglichen, können Sie die Arbeitsmappen aus dem Beta-Repository in das neue Repository kopieren.

### Änderungen an Beispieldatenquellen und Beschleuniger-Arbeitsmappen

Bei einem Versions-Upgrade ersetzen die neuen Beispieldatenquellen und Beschleuniger-Arbeitsmappen die alten Beispiele, sofern Sie die Beispieldatenquellen oder Beschleuniger nicht geändert und unter einem alternativen Speicherort gespeichert haben. (Vor Version 2022.2 wurden diese Beschleuniger als Beispielarbeitsmappen bezeichnet). Die geänderten Datenquellen und Arbeitsmappen werden beibehalten und die entsprechenden neuen Beispieldatenquellen oder Beschleuniger werden nicht installiert. Dies erfolgt Fall für Fall. Wenn Sie beispielsweise die Datenquelle Beispiel ‒ Superstore geändert haben, jedoch keine der anderen Beispieldatenquellen oder Beschleuniger, ersetzt das Installationsprogramm alle anderen Beispieldatenquellen oder Beschleuniger mit Ausnahme der Datenquelle Beispiel ‒ Superstore.

### Installieren eines endgültigen Produktversions-Upgrades auf demselben Computer

Für gewöhnlich nehmen Sie auf demselben Computer, auf dem Sie die vorherige endgültige Produktversion ausgeführt haben, das Upgrade auf die neue endgültige Produktversionsnummer vor. Sie müssen die ältere Version vor dem Installieren der neuen Version nicht deinstallieren.

Sie können mehrere Versions-Upgradeversionen von Tableau Desktop und Tableau Prep Builder auf demselben Computer installieren. Beim Upgrade einer Wartungsversion mit einer neueren Version wird die ältere Version überschrieben.

Um festzustellen, ob die Upgrade-Version Ihre aktuelle Version überschreibt, können Sie sich die Versionsnummern des Produkts ansehen. Die folgenden Beispiele zeigen, ob ein Upgrade die aktuell installierte Produktversion überschreibt.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>Aktuelle Version</td><td>Upgrade-Version</td><td>Überschreiben?</td></tr><tr><td>2021.3.1</td><td>2021.4.1</td><td>Nein</td></tr><tr><td>2021.4.1</td><td>2021.4.2</td><td>Ja</td></tr></tbody></table>

Nachdem Sie die neuere Version für eine Weile verwendet und alle Ihre Arbeitsmappen aktualisiert haben, sollten Sie die ältere Version deinstallieren, um Verwirrung und Durcheinander zu verhindern.

### Installieren eines endgültigen Produktversions-Upgrades auf einem anderen Computer

Wenn Sie ein Upgrade einer Produktversion von Tableau Desktop oder Tableau Prep Builder auf einem Computer installieren, der sich von dem unterscheidet, auf dem Sie die ältere Version installiert haben, müssen Sie zunächst den Product Key für Tableau Desktop oder Tableau Prep Builder auf dem ursprünglichen Computer deaktivieren. Sie können dann den Product Key zum Aktivieren von Tableau Desktop auf dem neuen Computer verwenden. Sie können die neue Version erst verwenden, nachdem Sie die Lizenz übertragen haben. Informationen dazu finden Sie im Thema über das [Verschieben oder Deaktivieren von Product Keys](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_move_or_deactivate.htm).

Wenn Sie eine Release-Versionsaktualisierung von Tableau Desktop oder Tableau Prep Builder in einer Umgebung mit Tableau Cloud oder Tableau Server installieren, wo Anmeldungsbasierte Lizenzverwaltung verwendet wird, müssen Sie sich nur anmelden, um Ihre Neuinstallation von Tableau Desktop oder Tableau Prep Builder zu aktivieren. Sie müssen die vorherige Version nicht deaktivieren. Die ältere Version wird, wenn sie nicht verwendet wird, automatisch von Anmeldungsbasierte Lizenzverwaltung zurückgerufen. Weitere Information finden Sie unter [Login-basierte Lizenzverwaltung](https://help.tableau.com/current/server/de-de/license_lblm.htm).

> [!IMPORTANT]
> 
> **Wichtig**: Tableau Prep Builder ist für die Zusammenarbeit mit Tableau Desktop konzipiert. Es wird empfohlen, Tableau Prep Builder auf dem gleichen Rechner wie Tableau Desktop zu installieren.

### Aktualisierungen an Arbeitsmappendesigns (nur Tableau Desktop)

Wenn Sie ein Upgrade von einer früheren Version von Tableau vornehmen und Sie eine Arbeitsmappe öffnen, die das Standarddesign verwendet, übernimmt Ihre Arbeitsmappe automatisch die Aktualisierungen am Design. Wenn Ihre Arbeitsmappe auf ein anderes Design festgelegt ist, das nicht dem Standarddesign entspricht, wird diese Einstellung beibehalten. Umgekehrt können Sie auch vom Standarddesign, wenn die Arbeitsmappe darauf eingestellt ist, in ein anderes, älteres Design wechseln. Weitere Informationen finden Sie unter [Formatieren auf Arbeitsmappenebene](https://help.tableau.com/current/pro/desktop/de-de/help.htm#formatting_workbook.htm) in der Tableau-Hilfe.

### Aktualisierungen an der benutzerdefinierten Geocodierung (nur Tableau Desktop)

Nach dem Upgrade sollten Sie Ihre benutzerdefinierte Geocodierung aktualisieren, um von den Fixes zu profitieren, die an den Geocodierungsdaten in Tableau vorgenommen wurden. Weitere Informationen finden Sie unter [Datenverschmelzung im Vergleich mit benutzerdefinierter Geocodierung](https://help.tableau.com/current/pro/desktop/de-de/help.htm#maps_customgeocode_datablend.htm) in der Tableau-Hilfe.

## Wissenswertes über Wartungs-Upgrades (nur Tableau Desktop)

Mit dot-Versionen (Wartungsversionen) bleibt Ihre Installation von Tableau Desktop stets auf dem neuesten Stand – einschließlich neuer Funktionen, Sicherheitsupdates und Fehlerbehebungen. Tableau Desktop ist standardmäßig so konfiguriert, dass dot-Versionen automatisch über die Funktion Automatische Produktaktualisierungen installiert werden. Wenn Sie Tableau Desktop zum ersten Mal starten, nachdem eine dot-Version verfügbar wurde, wird eine Aufforderung zum Herunterladen dieser Version angezeigt, wenn Sie Tableau Desktop beenden. Sie können die Aktualisierung verschieben oder überspringen. (Durch die Funktion "Produkt-Updates" wird kein Haupt-Upgrade automatisch installiert.)

Sie können auch jederzeit selbst prüfen, ob Produktaktualisierungen vorhanden sind, indem Sie im Menü Hilfe die Option Auf Produktaktualisierungen prüfen wählen. Wenn eine neue Wartungsversion verfügbar ist, bietet Ihnen Tableau die Möglichkeit, diese herunterzuladen und zu installieren.

**Hinweis:** Automatische Produktaktualisierungen und Auf Produktaktualisierungen prüfen sind nicht verfügbar, wenn Ihr Administrator diese Funktionen deaktiviert hat.

### Änderungen an vorhandenen Arbeitsmappen und Datenquellen (nur Tableau Desktop)

Bei einer dot-Version erfolgt keine Änderung an den Arbeitsmappen, Datenquellen und andere Dateien in Ihrem Tableau-Repository und alles in Tableau Desktop sollte so aussehen wie zuvor. Eine Ausnahme besteht darin, dass Tableau manchmal in einer Wartungsversion neue Datenquellen-Connectoren zur Verfügung stellt.

Informationen zu einzelnen Sicherheitslösungen, Fehlerbehebungen und anderen Änderungen in einer beliebigen dot-Version finden Sie auf der Seite [Versionshinweise](http://www.tableau.com/de-de/support/releases). Eine weitere Ressource ist die [Abonnement- und Wartungsrichtlinie](http://mkt.tableau.com/files/Tableau-Maintenance-Policy.pdf). Hier sind grundlegende Informationen über die Produktwartung zu finden.

### Bei nicht automatischen Installationen von Wartungsversionen (nur Tableau Desktop)

Wenn Wartungsaktualisierungen nicht auf Ihrem Computer installiert werden, ist Ihre Kopie von Tableau möglicherweise nicht für automatische Aktualisierungen konfiguriert, oder es liegt ein Problem mit der Aktualisierung vor. Weitere Informationen finden Sie im Abschnitt über die [Problembehebung bei Wartungsaktualisierungen (nur Tableau Desktop)](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_troubleshoot.htm#Maintenance_updates) im Problembehebungsartikel dieses Leitfadens.

Sie können in Tableau Desktop die Produktaktualisierungen aktivieren oder deaktivieren:

- Wählen Sie Hilfe > Einstellungen und Leistung > Automatische Produktaktualisierungen aktivieren.

Diese Option ist nur verfügbar, wenn "Produkt-Updates" während der Produktinstallation aktiviert war. Wenn die Funktion während der Installation deaktiviert war, ist dieses Menüelement ebenfalls deaktiviert.