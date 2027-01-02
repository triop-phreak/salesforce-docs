---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c5ac0bb93ebada472d9ce589ef85f65f60e235cac500cb6c92df2f8d997f702
title: Vor der Installation
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_intro.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a554826d51221f575dce01d455a2fdef0325bdcbe7f87de6926e3538a740bd35
description: Review system requirements, product keys, and ports before installing Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Vor der Installation

Dieser Artikel gibt einen Überblick über die Informationen, die Sie kennen sollten, bevor Sie Tableau Desktop, Tableau Prep Builder, Tableau Reader oder Tableau Public für sich selbst oder für andere in Ihrer Organisation installieren.

> [!IMPORTANT]
> 
> **Wichtig:** Installieren Sie Tableau Prep Builder und Tableau Server nicht auf demselben Computer!Es empfiehlt sich jedoch, Tableau Prep Builder auf dem selben Computer wie Tableau Desktop zu installieren.

## Systemanforderungen

Sie können Tableau Desktop, Tableau Prep Builder, Tableau Reader oder Tableau Public auf einem Computer mit Windows oder auf einem Mac installieren.Alle Computer, auf denen Sie Tableau-Produkte bereitstellen, müssen die Mindestsystemanforderungen (z. B. unterstützte Betriebssysteme, Arbeitsspeicheranforderungen und unterstützte virtuelle Umgebungen) erfüllen.

Informationen dazu finden Sie in den technischen Spezifikationen für:

- [Tableau Desktop](https://www.tableau.com/de-de/products/techspecs)
- [Tableau Prep](https://www.tableau.com/de-de/products/techspecs#prep)
- [Tableau Public](https://www.tableau.com/de-de/products/techspecs#public)
- [Tableau Reader](https://www.tableau.com/de-de/products/techspecs#reader)

### Unterstützung für Apple Silicon

Ab der Version 2024.2 verfügen Tableau Desktop und Tableau Prep Builder über native Unterstützung für Apple Silicon.Bevor Sie die Installationspakete für Tableau Desktop oder Tableau Prep Builder für Apple Silicon bereitstellen, sollten Sie die folgenden Knowledgebase-Artikel lesen:

- [Native Unterstützung für Apple Silicon für Tableau Desktop, Prep Builder, Reader und Public](https://help.salesforce.com/s/articleView?id=002234045&type=1&language=de)
- [In der Apple Silicon-Version von Tableau Desktop und Prep Builder sind einige Datenbank-Connectoren nicht enthalten](https://help.salesforce.com/s/articleView?id=002234044&type=1)
- [Apple Silicon (ARM)- und Intel-Mac-Versionen von Tableau Prep Builder können nicht gleichzeitig ausgeführt werden](https://help.salesforce.com/s/articleView?id=002234043&type=1)

**Hinweis:** Apple Silicon-Installationsprogramme für Tableau Desktop und Tableau Prep Builder unterstützen derzeit keine Offline-Aktivierung. Diese Funktionalität ist für eine zukünftige Version geplant. Wenn Sie die Aktivierung offline durchführen müssen, verwenden Sie die Intel-basierten Installationsprogramme.

## Produktschlüssel und Lizenzverwaltung

Um Tableau Desktop oder Tableau Prep Builder bereitzustellen, müssen Sie eine Creator-Lizenz erwerben oder über eine vorhandene Creator-Rolle für Tableau Server und Tableau Cloud verfügen.Informationen zum Erwerb einer Creator-Lizenz finden Sie unter [Tableau kaufen](https://buy.tableau.com/de-de/).

Wenn Sie eine Creator-Lizenz erwerben, aktiviert diese sowohl Tableau Desktop als auch Tableau Prep Builder, und sie enthält eine Creator-Lizenz für Tableau Server oder Tableau Cloud.Nach dem Kauf erhalten Sie eine Begrüßungs-E-Mail, in der die Informationen angegeben sind, die Sie zum Herunterladen und Installieren der Software benötigen.

Wenn Sie sich in einer Umgebung mit Tableau Cloud oder Tableau Server befinden, in der Anmeldungsbasierte Lizenzverwaltung verwendet wird, lesen Sie bitte [Auffinden des Product Keys](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_product_key.htm).[](https://help.tableau.com/current/server/de-de/license_lblm.htm)

Tableau stellt diverse Tools bereit, mit denen Sie die Lizenzierung und Nutzung in Ihrer Organisation nachverfolgen und verwalten können.Je nachdem, ob Sie Produktschlüssel oder Anmeldungsbasierte Lizenzverwaltung verwenden, werden Sie das entsprechende Tool von Tableau verwenden, das Ihnen beim Nachverfolgen und Verwalten Ihrer Lizenzen hilft.Weitere Informationen zum Verwalten von Lizenzen finden Sie unter [Verwalten der Tableau Desktop-Lizenznutzung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_reporting_admin.htm).

Wenn Sie ein Student oder eine Lehrkraft sind, können Sie eine kostenlose Jahreslizenz anfordern.Weitere Informationen finden Sie auf der Seite [Tableau-Hochschulprogramme](https://www.tableau.com/de-de/academic).

Tableau Reader, Tableau Desktop Free Edition und Tableau Desktop Public Edition sind kostenlos und erfordern keine Lizenz.

## Ports und Internetzugriff

Tableau Desktop, Tableau Reader, Tableau Desktop Public Edition und Tableau Prep Builder sind für den Betrieb mit Internetzugriff ausgelegt und verwenden gängige Ports (80 und 443).So benötigt beispielsweise Tableau Desktop Internetzugriff, um Kartenansichten sowie Webseiten in Dashboards zu laden und um Lizenzanforderungen zu verarbeiten.

Wenn Tableau keinen direkten Zugriff auf das Internet hat, stellen Sie sicher, dass die erforderlichen Domänen zugreifbar sind und die Firewall-Einstellungen auf diesem Computer sowie im Netzwerk Ihrer Organisation so konfiguriert sind, dass dieser Internetzugriff zugelassen wird.Ihr Netzwerkadministrator muss die Firewall- und Proxyeinstellungen möglicherweise konfigurieren.

Wenn die Lizenzierungsdomäne blockiert ist, fordert der Lizenzierungsaktivierungsprozess den Benutzer auf, eine Offline-Aktivierung durchzuführen. Hierfür muss mit einem anderen Computer auf das Internet zugegriffen werden.Wenn Tableau Desktop offline aktiviert wurde, ist für den Upgrade-Vorgang ein aktualisierter Produktschlüssel erforderlich.Weitere Informationen finden Sie unter [Installieren über die Benutzeroberfläche](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm) im Abschnitt „Offline-Aktivieren von Tableau Desktop (bei Bedarf)“.

Einzelheiten finden Sie unter [Erforderliche Adressen, Proxys und Ports](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_proxy.htm).

## Proxy-Umgebungen

Tableau Prep Builder unterstützt keinen Proxy mit Pass-Through- oder manueller Proxy-Authentifizierung.Informationen dazu finden Sie unter [Unterstützung von Proxy-Umgebungen](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_proxy.htm#proxy).

## Anzahl der installierten Versionen

Mehrere Versionen von Tableau Desktop und Tableau Prep Builder können nebeneinander installiert werden.

Die installierten Elemente, die von jeder Version gemeinsam genutzt werden (z. B. Dateitypaktionen, Registrierungseinträge usw.) sind nicht versioniert, sodass sie der zuletzt installierten Version des Produkts zugewiesen werden.

Sie können nur jeweils eine Version von Tableau Public auf einmal installieren.

### Fehlerbehebung bei einer Installation von Tableau Desktop Free Edition

Wenn Sie versuchen, Tableau Desktop Free Edition auf einem Computer zu installieren, auf dem zuvor eine lizenzierte Version mit Login-basierter Lizenzverwaltung (LBLM) verwendet wurde, wird Ihnen möglicherweise die Option zum Installieren der Free Edition nicht angezeigt.In diesem Fall müssen Sie LBLM auf Ihrem Computer deaktivieren, bevor Sie Tableau Desktop Free Edition installieren.

## SSL-Konfiguration

Tableau Desktop und Prep Builder erfordern eine Kettendatei, um eine Verbindung zu einem SSL-fähigen Tableau Server herzustellen.Um eine Verbindung zu einem Server herzustellen, der SSL verwendet, müssen Sie sicherstellen, dass auf dem Computer, auf dem Tableau Desktop und Prep Builder installiert sind, das erforderliche Stammzertifikat installiert ist.

Weitere Informationen finden Sie unter [Konfigurieren von SSL](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_ssl.htm).

## Datenbanktreiber

> [!IMPORTANT]
> 
> **Wichtig:**Tableau Prep Builder ist nur als 64-Bit-Version verfügbar.Wenn Sie bereits 32-Bit-Treiber installiert haben, müssen Sie die 64-Bit-Version dieser Treiber installieren, um Ihre Daten mit Tableau Prep Builder zu verbinden.

Tableau verwendet Connectors, um Verbindungen zu unterschiedlichen Datenbanken herzustellen. Bei einigen Connectors müssen Treiber mit diesen Datenbanken kommunizieren.Im Hinblick auf Treiber ist es am einfachsten, Tableau zu installieren und dann zu versuchen, eine Verbindung zu den Daten herzustellen.

Wenn Sie das erste Mal versuchen, eine Verbindung zu Tableau herzustellen, wird Ihnen dazu ein entsprechendes Dialogfeld angezeigt, das in etwa so aussieht:

![Warnung, dass der Benutzer einen Treiber herunterladen muss, um den Connector zu verwenden.](/tableau/current/de-de/desktopdeploy/de-de/Img/NeedDriver.PNG)

Wenn dieser Fehler angezeigt wird, klicken Sie auf die Schaltfläche zum Herunterladen der Treiber und wechseln Sie zur Seite [Treiber herunterladen](http://www.tableau.com/de-de/support/drivers) auf der Tableau-Website.Befolgen Sie die Anweisungen für Ihren Connector, um den gewünschten Treiber abzurufen.

Für Tableau Prep Builder ist ein spezieller Treiber zum Herstellen einer Verbindung zu einer Oracle-Datenbank erforderlich.Führen Sie zum Herunterladen des korrekten Treibers auf der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers#oracle) einen Bildlauf zum unteren Rand der Seite durch, und suchen Sie den Treiber für **Tableau Prep Builder: <_Version_\>**, um ihn zu installieren.

Weitere Informationen zu den verschiedenen Connectoren, die von Tableau Desktop unterstützt werden, finden Sie in der Hilfe unter [Connector-Beispiele](https://help.tableau.com/current/pro/desktop/de-de/help.htm#exampleconnections_overview.htm).

## Kompatibilität

Es kann zu Kompatibilitätsproblemen mit Dateien kommen, wenn Sie versuchen, Dateien zwischen unterschiedlichen Versionen von Tableau Desktop und zwischen Tableau Desktop und Tableau Server und Tableau Cloud freizugeben.Stellen Sie sicher, dass die Version von Tableau Desktop, die Sie installieren, sowie nachfolgende Aktualisierungen mit der Version von Tableau Server kompatibel sind, die verwendet werden soll.So können Sie beispielsweise nicht von Tableau Desktop aus in Tableau Server veröffentlichen, wenn Sie eine Tableau Desktop\-Version verwenden, die neuer als Ihre Tableau Server-Version ist.

Weitere Informationen finden Sie unter [Kompatibilität von Tableau-Versionen](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_version_compat_top.htm).

## Aktualisierungsverwaltung (nur Tableau Desktop)

Tableau Desktop installiert standardmäßig Punkt-Versionen (Wartungsversionen), sobald diese verfügbar sind.

Wenn Sie eine bessere Kontrolle darüber haben möchten, welche Version von Tableau Desktop für Benutzer installiert wird, können Sie das Produktaktualisierungs-Feature für Ihre Benutzer deaktivieren.Sie können auch steuern, auf welche Version von Tableau Desktop Ihre Benutzer aktualisieren können.

Während des Installationsvorgangs können Produktaktualisierungen für jede Tableau Desktop\-Instanz über die Anpassungsseite des Installationsprogramms (Windows) oder durch die Integration einer Befehlszeilenoption deaktiviert werden.Dabei wird ebenfalls das Feature „Nach Produktupdates suchen“ deaktiviert, das es Benutzern ermöglicht, jederzeit nach den neuesten Tableau Desktop\-Wartungsaktualisierungen zu suchen und sie auf ihrem Computer zu installieren.Wenn Tableau Desktop bereits installiert ist, können Sie eine Aktualisierung der Registrierung (oder PLIST-Datei auf einem Mac) auf vorhandenen Tableau Desktop\-Clients bereitstellen, um Aktualisierungen zu verwalten.

Weitere Informationen über das Steuern von Produkt-Updates für Ihre Benutzer finden Sie im Thema über das [Steuern von Produktaktualisierungen für Tableau Desktop](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_product_updates_admin.htm).

## Verwaltung der Dateiwiederherstellung

Bei einem Absturz erstellen und speichern Tableau Desktop und Tableau Prep Builder automatisch eine wiederhergestellte Version Ihrer laufenden Arbeit.

Tableau Desktop speichert automatisch alle paar Minuten die Arbeitsmappen Ihres Benutzers. Die wiederhergestellte Version der Arbeitsmappe wird am gleichen Speicherort wie die Originaldatei oder im Ordner Eigenes Tableau-Repository/Arbeitsmappen als TWBR-Datei (Tableau Workbook Recovery) gespeichert.Neue Arbeitsmappen werden unter dem Namen "Buch1" mit einer numerischen ID gespeichert.

Tableau Prep Builder (Version 2020.3.3 und höher) speichert Ihre Schemadatei automatisch bei jeder Änderung.Wenn das Programm abstürzt oder unerwartet heruntergefahren wird, wird die wiederhergestellte Version der Datei im Ordner Eigenes Tableau Prep-Repository/Wiederhergestellte Schemata des Benutzers mit demselben Namen als TFLR-Datei (Tableau Flow Recovery) gespeichert.Neue Schemata werden mit dem Namen "Schema1" gespeichert.

Die Wiederherstellungsfunktion ist standardmäßig aktiviert.Tableau Desktop\-Benutzer können diese Option aktivieren und deaktivieren, indem sie im Menü Hilfe die Optionen Einstellungen und Leistung > Automatisches Speichern aktivieren auswählen.Wenn Sie diese Funktion während der Installation aktivieren möchten, können Sie die Einstellung für die Eigenschaft `AUTOSAVE` ändern.In diesem Fall ist die Menüoption Automatisches Speichern aktivieren für Benutzer nicht verfügbar.

Tableau Prep Builder\-Benutzer können diese Funktion nicht aktivieren und deaktivieren.Stattdessen können Administratoren die Funktion während der Installation deaktivieren, indem sie die Einstellung für die Eigenschaft `AUTOSAVE` ändern.

Diese Funktion kann in Tableau Desktop und Tableau Prep Builder auch nach der Installation von einem Administrator deaktiviert werden.Weitere Informationen finden Sie unter [Deaktivieren der Dateiwiederherstellung](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_setting_changes.htm#autosave_off).

## Andere Artikel in diesem Abschnitt