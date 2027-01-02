---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3f2cf28cd4e5a6634414cc80037653a797a3394e0ac35acc4ddac90e343865e
title: Verwalten von Dashboard- und Visualisierungs-Erweiterungen in Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dashboard_extensions_server.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dashboard_extensions_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: feda52b91913ac58d3252a627513443efb5d5dfb6fc4d0d13a8eea69f05fb73f
description: Manage dashboard and viz extensions on Tableau Cloud or Tableau Server, including trusted and safe-listed extensions.
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Dashboard- und Visualisierungs-Erweiterungen in Tableau Server

Tableau-Erweiterungen sind Webanwendungen, mit denen Sie die in einer Tableau-Arbeitsmappe bereitgestellten Analysen erweitern können. Erweiterungen lassen sich nahtlos integrieren und interagieren über die [Tableau-Erweiterungs-API](https://tableau.github.io/extensions-api) mit dem Rest der Tableau-Arbeitsmappe.

Dashboarderweiterungen werden in benutzerdefinierten Dashboardzonen ausgeführt und können mit dem Rest des Dashboards interagieren. Mit Dashboarderweiterungen haben Benutzer die Möglichkeit, direkt in Tableau mit anderen Anwendungen zu interagieren. Visualisierungserweiterungen werden in Arbeitsblättern ausgeführt und geben Benutzern die Möglichkeit, benutzerdefinierte Visualisierungstypen zu verwenden. Tableau-Benutzer greifen auf Dashboarderweiterungen über Dashboardobjekte zu. Auf Visualisierungserweiterungen greifen sie über die Karte „Markierungen“ des Arbeitsblattes zu.

**Hinweis:** Serveradministratoren haben die Möglichkeit, Dashboard- und Visualisierungserweiterungen auf dem Server zu aktivieren oder die Ausführung bestimmter Erweiterungen zu blockieren. Administratoren können Erweiterungen zur Zulassungsliste hinzuzufügen und steuern, auf welchen Datentyp die Erweiterungen zugreifen können. Der Serveradministrator kann zudem konfigurieren, ob Benutzern auf der Site Eingabeaufforderungen angezeigt werden sollen, wenn sie Erweiterungen hinzufügen oder anzeigen. Serveradministratoren haben außerdem die Möglichkeit, die Verwendung bestimmter Erweiterungen auf allen Sites zu blockieren. Informationen zur Erweiterungssicherheit und zu den empfohlenen Bereitstellungsoptionen finden Sie unter [Sicherheit von Erweiterungen – Best Practices für die Bereitstellung](https://help.tableau.com/current/server-linux/de-de/security_extensions.htm)

Informationen übe die Verwendung von Dashboarderweiterungen in Tableau finden Sie unter [Verwenden von Dashboarderweiterungen](https://help.tableau.com/current/pro/desktop/de-de/dashboard_extensions.htm).  

Informationen über die Verwendung von Visualisierungs-Erweiterungen finden Sie unter [Hinzufügen von Visualisierungs-Erweiterungen zu einem Arbeitsblatt](https://help.tableau.com/v0.0/pro/desktop/de-de_extensions.htm).

Sie sind auf der Suche nach Tableau Cloud? Siehe [Verwalten von Dashboarderweiterungen in Tableau Cloud](https://help.tableau.com/current/online/de-de/dashboard_extensions_server.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.").[](https://help.tableau.com/current/online/de-de/dashboard_extensions_server.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.")

## Vor der Ausführung von Erweiterungen in Tableau Server

Erweiterungen sind eine offene Plattform, aber im Allgemeinen gibt es zwei Standards, die berücksichtigt werden müssen:

- Vertrauenswürdige Tableau-Erweiterungen sind Erweiterungen, die speziell überprüft und auf von Tableau verwalteten Hosts bereitgestellt werden. Zu diesen Erweiterungen gehören Lösungen, die von Tableau erstellt und verwaltet werden, Lösungen, die von Tableau Exchange-Partnern entwickelt wurden, die mit dem Überprüfungs- und Hostdienst von Tableau bereitgestellt werden, sowie Lösungen, die in der geschützten Umgebung unserer Legacy-Sandbox-Erweiterungen gehostet werden.
- Netzwerkfähige Erweiterungen sind Erweiterungen, die auf einem Drittanbieter-Server gehostet werden. Netzwerkfähige Erweiterungen können nützlich sein, wenn Entwickler die Bereitstellung ihrer Erweiterungen ohne Beteiligung von Tableau verwalten möchten. Dazu gehören Erweiterungen, die von Partnern direkt verwaltet werden, damit sie einen besseren Produktionssupport bieten können, Erweiterungen, die in Ihrem lokalen Netzwerk gehostet und bereitgestellt werden, und Erweiterungen, die die Kommunikation mit Diensten von Drittanbietern außerhalb von Tableau erfordern. Netzwerkfähige Erweiterungen haben vollen Zugriff auf das Internet.

**Hinweis:** Tableau unterstützt die Integration in Salesforce Einstein Discovery über die Einstein Discovery-Dashboarderweiterung. Dies ist eine spezielle Erweiterung, die Zugriff auf Daten in Salesforce.com hat und standardmäßig zulässig ist. Hierbei handelt es sich nicht um eine netzwerkfähige Erweiterung oder eine Sandbox-Erweiterung. Weitere Informationen zur Einstein Discovery-Integration finden Sie in den [Tableau Server-Versionshinweise](https://help.tableau.com/current/server-linux/de-de/whatsnew_server.htm#2021-1-einstein-predictions).

### Vertrauenswürdige Tableau-Erweiterungen

Seit 2025.3 bezeichnet Tableau mit „Vertrauenswürdige Erweiterungen“ (Trusted Extensions) jene Auswahl von Erweiterungen von Tableau Exchange, die für die Verwendung freigegeben wurden. Vertrauenswürdige Erweiterungen werden auf Tableau-Servern gehostet und sollen die Kommunikation zwischen Benutzerclients und Tableau auf das notwendige Maß einschränken. Diese Erweiterungen wurden vor der Bereitstellung auf Netzwerkkommunikation getestet und auf Schwachstellen untersucht. Dieser Erweiterungsstandard wird verwendet, um einen kontrollierteren Zugriff auf Erweiterungen zu ermöglichen. Dieser Standard umfasst Folgendes:

- Sandbox-Erweiterungen werden von Tableau gehostet und verwenden W3C-Standards, z. B. Content Security Policy (CSP), um sicherzustellen, dass die Erweiterung keine Netzwerkaufrufe außerhalb des Tableau Sandbox-Hosts tätigen kann. Eine Sandbox-Erweiterung kann Daten abfragen, aber die Sandbox-Umgebung blockiert die Kommunikation dieser Daten an anderer Stelle. Sandbox-Erweiterungen werden in Tableau 2019.4 und höher unterstützt. Standardmäßig können Sandbox-Erweiterungen ausgeführt werden, wenn Erweiterungen für die Site aktiviert sind.
- In Tableau erstellte Erweiterungen sind Lösungen, die vom Tableau-Entwicklungsteam entwickelt und aktiv gepflegt werden. In Tableau erstellte Erweiterungen sind so konzipiert, dass die Kommunikation zum Benutzerclient geleitet wird, anstatt Benutzerdaten von außerhalb abzufragen. Dadurch wird das Risiko der Datenexfiltration und -speicherung begrenzt. In Tableau erstellte Erweiterungen unterliegen außerdem den SDLC-Standards (Software Development Life Cycle) von Salesforce. Standardmäßig können in Tableau erstellte Erweiterungen ausgeführt werden, wenn Erweiterungen für die Site aktiviert sind.
- Von vertrauenswürdigen Tableau-Partnern erstellte Erweiterungen sind Lösungen, die von akkreditierten Tableau- und Salesforce-Partnern entwickelt und aktiv gepflegt werden und Tableau Exchange unterstützen. Tableau-Entwickler validieren diese Drittanbieterlösungen durch manuelle Tests, bevor sie als vertrauenswürdige Tableau-Erweiterungen bereitgestellt werden. Tableau-Entwickler führen Funktions- und Netzwerkkommunikationstests sowie automatisierte Code-Scans der Erweiterungen durch, bevor sie einem dedizierten Tableau-Host bereitgestellt werden. Von vertrauenswürdigen Tableau-Partnern erstellte Erweiterungen können von Ihrem Tableau-Administrator aktiviert werden.

### Netzwerkfähige Erweiterungen

Netzwerkfähige Erweiterungen sind Webanwendungen und können auf beliebigen Computern ausgeführt werden, die als Webserver eingerichtet sind. Dazu zählen lokale Computer, Computer in Ihrer Domäne sowie Webservices von Drittanbietern. Da netzwerkfähige Erweiterungen auf Servern von Drittanbietern gehostet werden und auf Daten in der Arbeitsmappe zugreifen können, sollten Sie nur Erweiterungen zulassen, denen Sie vertrauen. Informationen dazu finden Sie unter [Testen der Sicherheit netzwerkfähiger Erweiterungen](#Test).

### Standardmäßige Erweiterungseinstellungen

Administratoren können die Erweiterungseinstellungen in Tableau Server verwenden und die Erweiterungen, die ausgeführt werden dürfen, einschränken.

- Standardmäßig können Erweiterungen ausgeführt werden, sofern sie nicht explizit deaktiviert sind. Dies kann vom Serveradministrator für alle Sites verwaltet werden, kann aber auch vom Site-Administrator für eine bestimmte Site deaktiviert werden.
- Es wird empfohlen, die Verwendung von vertrauenswürdigen Tableau-Erweiterungen zuzulassen. Standardmäßig werden Sandbox-Erweiterungen und in Tableau erstellte Erweiterungen ausgeführt, wenn Erweiterungen für die Site aktiviert sind. Von vertrauenswürdigen Tableau-Partnern erstellte Erweiterungen können vom Administrator aktiviert werden.
- In der Standardeinstellung sind keine netzwerkfähigen Erweiterungen erlaubt, es sei denn, sie wurden explizit der Zulassungsliste hinzugefügt. Es sind nur Erweiterungen zulässig, die das HTTPS-Protokoll verwenden. Dieses Protokoll gewährleistet einen verschlüsselten Kanal zum Senden und Empfangen von Daten (einzige Ausnahme: `http://localhost`). Einige Erweiterungen erfordern vollständige Datenberechtigungen (Zugriff auf die zugrunde liegenden Daten). Diese Erweiterungen können nur dann in Tableau Server ausgeführt werden, wenn Sie die Erweiterung ausdrücklich der Zulassungsliste hinzufügen und der Erweiterung Zugriff auf sämtliche Daten erlauben.

## Kontrollieren der Verwendung von Erweiterungen

Serveradministratoren können eine globale Einstellung zum Zulassen von Erweiterungen für alle Seiten auf dem Server kontrollieren. Zudem können Serveradministratoren Erweiterungen (einschließlich Sandbox-Erweiterungen) auf eine globale Sperrliste setzen, um ihre Ausführung zu verhindern (siehe [Blockieren bestimmter Erweiterungen](#Block)). Standardmäßig sind alle Sandbox-Erweiterungen auf dem Server aktiviert; jedoch können Site-Administratoren die Standardeinstellung überschreiben und Sandbox-Erweiterungen für die Site verbieten.

### Ändern der globalen Einstellung zum Aktivieren von Erweiterungen auf dem Server

1. Wenn Sie diese Einstellung für den Server ändern möchten, navigieren Sie zu Alle Sites verwalten > Einstellungen > Erweiterungen. Wenn der Server lediglich über eine einzelne Site verfügt, werden die globalen Steuerelemente auf der Einstellungsseite für die Site angezeigt.
2. Aktivieren oder deaktivieren Sie unter „Dashboard- und Visualisierungs-Erweiterungen“ das Kontrollkästchen Zulassen, dass Erweiterungen auf diesem Server ausgeführt werden. Wenn diese Option nicht ausgewählt ist, dürfen Erweiterungen nicht ausgeführt werden. Diese globale Einstellung überschreibt die Einstellung Zulassen, dass Erweiterungen auf diesem Server ausgeführt werden für jede Site.

### Ändern der Standardeinstellungen für eine Website

Serveradministratoren können festlegen, ob Erweiterungen für die Site aktiviert werden sollen und ob vertrauenswürdige Tableau-Erweiterungen auf der Site erlaubt sind. Das heißt, wenn Erweiterungen auf dem Server aktiviert sind, erlauben die Standardeinstellungen der Site die Verwendung von Sandbox- und Tableau-eigenen Erweiterungen auf der Site, sofern die Erweiterungen nicht ausdrücklich auf dem Server blockiert wurden. Die Standardeinstellungen der Site erlauben die Ausführung netzwerkfähiger Erweiterungen, wenn sie in der Zulassungsliste für die Site aufgeführt sind. Jede Erweiterung kann aktiv der Zulassungsliste hinzugefügt werden, wodurch diese Erweiterung dann für die Verwendung auf der Site aktiviert wird.

1. Wenn Sie diese Einstellungen für die Site ändern möchten, navigieren Sie zu Einstellungen > Erweiterungen.
2. Konfigurieren Sie unter „Dashboard- und Visualisierungs-Erweiterungen“ die folgenden Optionen:
    
    - Die Ausführung von Erweiterungen auf dieser Site zulassen
    - Die Ausführung von vertrauenswürdigen Erweiterungen auf dieser Site zulassen

Serveradministratoren können Erweiterungen zur Zulassungsliste einer Site hinzufügen oder daraus entfernen. Beim Hinzufügen einer Erweiterung zur Zulassungsliste können Sie Berechtigungen konfigurieren, die der Erweiterung (falls erforderlich) vollständigen Datenzugriff erlauben. Siehe [Hinzufügen von Erweiterungen zur Zulassungsliste und Konfigurieren der Erweiterung](#Add).

## Verwenden der Zulassungsliste

Verwenden Sie die Zulassungsliste, um die Ausführung bestimmter Erweiterungen auf einer Site zuzulassen. Die Zulassungsliste wird in erster Linie für netzwerkfähige Erweiterungen verwendet. Im Gegensatz zu vertrauenswürdigen Tableau-Erweiterungen, die von bekannten Tableau-Hosts bereitgestellt werden und standardmäßig ausgeführt werden dürfen, sind netzwerkfähige Erweiterungen nur dann zulässig, wenn sie aktiv zur Zulassungsliste hinzugefügt wurden. Die Zulassungsliste ermöglicht Ihnen außerdem zu steuern, ob Benutzer um eine Berechtigung gebeten werden, damit die Erweiterung ausgeführt werden darf, und ob die Erweiterung Zugriff auf alle Daten (zugrunde liegende Daten) in der Arbeitsmappe erhält.

Standardmäßig dürfen vertrauenswürdige Tableau-Erweiterungen ausgeführt werden, einschließlich Sandbox- und in Tableau erstellter Erweiterungen. Sie müssen sie nur dann der Zulassungsliste hinzufügen, wenn die Standardeinstellungen geändert wurden und die Erweiterungen nicht mehr zulässig sind. Das Gleiche gilt für Erweiterungen, die von vertrauenswürdigen Tableau-Partnern erstellt wurden: Wenn sie zulässig sind, müssen Sie sie nicht aktiv der Zulassungsliste hinzufügen.

### Ermitteln der URL einer Erweiterung

Als Webanwendung ist einer Erweiterung eine URL zugeordnet. Sie können diese URL verwenden, um die Erweiterung zu testen und zu verifizieren. Sie können auch die URL verwenden, um die Erweiterung der Zulassungsliste oder der Sperrliste hinzufügen, um vollständigen Datenzugriff zuzulassen bzw. jeglichen Zugriff zu untersagen.  
Um netzwerkfähige Erweiterungen oder andere Erweiterungen zuzulassen, müssen Sie die URL der Erweiterung suchen und der Zulassungsliste hinzufügen. Durch das Hinzufügen der URL zur Zulassungsliste erlauben Sie die Kommunikation mit der Webanwendung. Es gibt mehrere Möglichkeiten, die URL der Erweiterung zu ermitteln.  

#### In Tableau Exchange  

Wenn Sie eine Erweiterung verwenden, die Sie aus Tableau Exchange heruntergeladen haben, finden Sie die URL der Erweiterung auf der entsprechenden Exchange-Seite. Öffnen Sie die Kachel für die Erweiterung, suchen Sie unter „Technische Spezifikationen“ nach der URL unter der Überschrift Gehostet bei.

![Eine Tableau Exchange-Kachel für eine Erweiterung, die anzeigt, wo die „Gehostet bei“-URL zu finden ist](/tableau/current/de-de/server-linux/de-de/Img/gallery_ext_url_350x187.png)  

#### In der Manifestdatei  

Wenn Sie über die Erweiterungsmanifestdatei (`.trex`) verfügen, eine XML-Datei zur Definition von Eigenschaften für die Erweiterung, finden Sie die URL im Element `<source-location>`. Sie können die Erweiterungsmanifestdatei abrufen, wenn Sie die Erweiterung von Tableau Exchange über Ihren Webbrowser herunterladen. Öffnen Sie die Erweiterungsmanifestdatei in einem Texteditor.

```

<source-location>
    <url>https://www.example.com/myExtension.html</url>
</source-location>

				
```

#### Identifizieren einer Dashboarderweiterung mithilfe des Dialogfeldes „Info“

Für Dashboarderweiterungen finden Sie die URL in den Erweiterungseigenschaften im Kontextmenü der Dashboarderweiterung. Klicken Sie im Menü Weitere Optionen auf Über.

![Ein Kontextmenü mit den Optionen "Info", "Erneut laden", "Debugging-Optionen", "Unverankert", "Breite fixieren", "Breite bearbeiten", "Layout-Container auswählen", "Aufheben" und "Von Dashboard entfernen".](/tableau/current/de-de/server-linux/de-de/Img/about_extension_menu_224x217.png)

Im Dialogfeld „Info“ werden der Name der Erweiterung, der Autor, die Website des Autors sowie die URL der Erweiterung angezeigt.

![Ein Dialogfeld mit Details zur Beispielerweiterung der Datenquelle, beispielsweise deren URL, Versionsnummer und Instanz-ID.](/tableau/current/de-de/server-linux/de-de/Img/about_extension_url_281x209.png)

### Hinzufügen von Erweiterungen zur Zulassungsliste und Konfigurieren der Erweiterung

Um Benutzern den Zugriff auf netzwerkfähige Erweiterungen zu ermöglichen, fügen Sie die Erweiterung der Zulassungsliste für die Site hinzu. Wenn Sie der Zulassungsliste eine Erweiterung hinzufügen, hat die Erweiterung standardmäßig nur Zugriff auf zusammengefasste (oder aggregierte) Daten. Außerdem können Sie auch steuern, ob Benutzern eine Eingabeaufforderung angezeigt werden soll, in der nachgefragt wird, ob der Erweiterung der Zugriff auf Daten erlaubt werden soll. Sie können der Zulassungsliste eine Erweiterung (z. B. eine Sandbox-Erweiterung) hinzufügen, damit Sie konfigurieren können, ob Benutzern Eingabeaufforderungen angezeigt werden sollen. Wenn Sie die Eingabeaufforderung für Benutzer ausblenden, kann die Erweiterung sofort ausgeführt werden.

1. Navigieren Sie zu Einstellungen > Erweiterungen.
2. Fügen Sie unter Bestimmte Erweiterungen aktivieren die URL der Erweiterung hinzu. Siehe [Ermitteln der URL einer Erweiterung](#Identify).
    
    **Tipp:** Sie können einen Punkt und ein Sternchen (`.*`) als Platzhalter in der URL verwenden, um alle Erweiterungen in einer bestimmten Domäne oder an einem bestimmten Speicherort zuzulassen. Beispiel: Wenn Sie alle Erweiterungen in der Domäne unter „example.com“ zulassen möchten, die Port 8080 verwenden, würden Sie die folgende URL hinzufügen: `https://example.com:8080/.*`. Weitere Informationen finden Sie unter [Verwenden von regulären Ausdrücken in URLs in einer Zulassungsliste](#RegEx).
3. Wählen Sie aus, ob Sie die Option Vollständiger Datenzugriff für die Erweiterung Zulassen oder Verweigern möchten.
    
    Der vollständige Datenzugriff beinhaltet nicht nur den Zugriff auf die Zusammenfassung oder die aggregierten Daten, sondern auch auf die zugrunde liegenden Daten in der Ansicht. Zudem schließt der vollständige Datenzugriff Informationen zu den Datenquellen ein, beispielsweise die Namen der Verbindung, Felder und Tabellen. Wenn Sie der Zulassungsliste eine Erweiterung hinzufügen, die Sie verwenden möchten, möchten Sie für gewöhnlich auch, dass die Erweiterung im Bedarfsfall auf sämtliche Daten zugreifen kann. Bevor Sie eine Erweiterung zur Zulassungsliste hinzufügen, [Testen der Sicherheit netzwerkfähiger Erweiterungen](#Test).
4. Wählen Sie für Eingabeaufforderungen die Option Anzeigen oder Ausblenden aus.
    
    Benutzern werden standardmäßig Eingabeaufforderungen angezeigt, wenn sie einem Dashboard eine Erweiterung oder einem Arbeitsblatt eine Visualisierungs-Erweiterung hinzufügen, oder wenn sie mit einer Ansicht interagieren, die eine Erweiterung enthält. In der Eingabeaufforderung erhalten Benutzer Details zu der Eingabeaufforderung und sie erfahren, ob die Erweiterung Zugriff auf die vollständigen Daten hat. Mithilfe der Eingabeaufforderung können Benutzer die Ausführung der Erweiterung zulassen oder verweigern. Sie können die Eingabeaufforderung für Benutzer ausblenden, wodurch die Erweiterung sofort ausgeführt werden kann.

### Sicherstellen, dass die Erweiterung über Berechtigungen für den Zugriff auf die Arbeitsmappe oder Ansicht verfügt

Eine Dashboard- oder Visualisierungserweiterung benötigt Zugriff auf die in der Ansicht sichtbaren Daten. Die sichtbaren Daten sind zusammengefasste, aggregierte Daten, die in einem Arbeitsblatt oder Dashboard dargestellt werden. Stellen Sie sicher, dass die Berechtigung der Arbeitsmappe oder Ansicht das Herunterladen von Zusammenfassungsdaten erlaubt. Die Erweiterung lädt die Daten nicht herunter. Die Erweiterung erfordert lediglich eine Berechtigung, damit sie mit den Daten in der Ansicht interagieren kann.

## Blockieren bestimmter Erweiterungen

Die globale Standardrichtlinie erlaubt die Verwendung von Erweiterungen in Tableau. Standardmäßig dürfen Sandbox- und in Tableau erstellte Erweiterungen ausgeführt werden. Sites dürfen vertrauenswürdige, von Partnern erstellte Erweiterungen und alle netzwerkfähigen Erweiterungen aktivieren, die in der Zulassungsliste aufgeführt sind. Serveradministratoren können die Ausführung bestimmter Erweiterungen verhindern, indem sie sie der Sperrliste für den Server hinzufügen. Wenn eine Erweiterung in der globalen Sperrliste aufgeführt ist, werden sämtliche Einstellungen für die Erweiterung in der Zulassungsliste für eine Site überschrieben.

1. Wenn Sie eine Erweiterung der Sperrliste für den Server hinzufügen möchten, navigieren Sie zu Alle Sites verwalten > Einstellungen > Erweiterungen. Bei Installationen mit einzelnen Sites befindet sich die Sperrliste auf der Einstellungsseite Erweiterungen für die Site.
2. Fügen Sie unter Bestimmte Erweiterungen sperren die URL der Erweiterung hinzu. Siehe [Ermitteln der URL einer Erweiterung](#Identify).

### Verwenden von regulären Ausdrücken in URLs in einer Zulassungsliste

Im Allgemeinen sollten Sie, wenn Sie der Zulassungsliste eine Erweiterung hinzufügen, die konkrete URL der Erweiterung verwenden. Es kann jedoch vorkommen, dass Sie mehrere Erweiterungen zulassen möchten, die unter derselben Domäne und demselben Speicherort gehostet werden. In solch einem Fall empfiehlt es sich, in der URL ein Platzhalterzeichen zu verwenden. Die Verwendung von regulären Ausdrücken wird in den Erweiterungseinstellungen unterstützt.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 162px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 540px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Regulärer Ausdruck</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Beschreibung</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>.</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ein Punkt (.) ist ein Platzhalter, den Sie zum Abgleichen beliebiger Zeichen verwenden können. Wenn Sie in der URL anstelle eines Platzhalters einen Punkt (.) angeben müssen, können Sie dem Punkt einen umgekehrten Schrägstrich (<code>\.</code>) als Escape-Zeichen voranstellen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ein Sternchen (*) ist ein Quantifizierer, der eine oder mehrere Instanzen des vorherigen Zeichens angibt.</td></tr></tbody></table>

Gehen Sie beim Verwenden von Platzhaltern vorsichtig vor, damit die Zulassungsliste nicht zu freizügig wird und Erweiterungen versehentlich Zugriff erlaubt.

Die folgende Tabelle zeigt einige Beispiele für die Verwendung regulärer Ausdrücke in der URL. Beachten Sie, dass diese Beispiele nicht das Protokoll und die vollständige URL der Erweiterung zeigen. Es sind nur Erweiterungen zulässig, die das HTTPS-Protokoll verwenden (mit Ausnahme von http://localhost).

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 242px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 304px;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Spezifizieren von...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beispiel</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Erläuterung</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domänenbereich</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">.*\.beispiel.de</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Alle Subdomänen unter „beispiel.de“.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle Ports</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">beispiel.de:.*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Erweiterungen dürfen von allen Ports aus auf „beispiel.de“ zugreifen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle Erweiterungen unter Domäne, Port und Pfad</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">beispiel.de:8080/xyz/.*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Allen Erweiterungen unter der Domäne „beispiel.de“, die den Port&nbsp;8080 verwenden und sich in „xyz“ befinden, ist der Zugriff gestattet.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle Ports für einen Bereich von Domänen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">.*\.beispiel.de:.*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Erlaubt den Zugriff auf Erweiterungen auf allen Ports aller Subdomänen unter „beispiel.de“.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alle Erweiterungen unter einer Domäne und einem Pfad, die mit dem Muster übereinstimmen</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">beispiel.de/t.c/.*</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ermöglicht den Zugriff auf Erweiterungen, die in „beispiel.de“ unter Ordnern ausgeführt werden, die mit dem Muster „t.c“ übereinstimmen. Zum Beispiel „tic“, „tac“ oder „toc“.</td></tr></tbody></table>

## Testen der Sicherheit netzwerkfähiger Erweiterungen

Erweiterungen sind Webanwendungen, die über die Erweiterungs-API mit Daten in Tableau interagieren. Wenn Sie netzwerkfähige Erweiterungen zulassen, die nicht direkt von Tableau geprüft und verwaltet werden, sollten Sie sich darüber im Klaren sein, dass diese Erweiterungen Netzwerkaufrufe tätigen und auf Ressourcen im Internet zugreifen können. Tableau empfiehlt, netzwerkfähige Erweiterungen zu testen und deren Funktionsweise zu untersuchen, bevor sie für den breiten Einsatz freigegeben werden.  

### Untersuchen der Quelldateien

Erweiterungen beinhalten verschiedene HMTL-, CSS- und JavaScript-Dateien sowie eine XML-Erweiterungsmanifestdatei (\*.trex), mit deren Hilfe die Eigenschaften in der Erweiterung definiert werden. Wenn Sie eine netzwerkfähige Erweiterung überprüfen, empfehlen wir, sich direkt an den Entwickler der Erweiterung zu wenden, um Zugriff und Berechtigung zur Überprüfung zu erhalten. Tableau stellt keine Quelldateien anderer Entwickler bereit und bietet auch keinen Zugriff darauf.

Wenn der Code für eine Erweiterung auf GitHub öffentlich verfügbar ist, kann er dort überprüft oder heruntergeladen werden. In der Erweiterungsmanifestdatei (`*.trex`) finden Sie Informationen zum Quellverzeichnis oder die URL, wo die Erweiterung gehostet wird, sowie den Namen des Autors und die Website des Autors oder Unternehmens, an den bzw. das Sie sich bei Supportfragen wenden können. Im Element `<source-location>` ist die URL angegeben. Im Element `<author>` ist der Name des Unternehmens und die Website angegeben, die Sie bei Supportfragen kontaktieren können (`website="SUPPORT_URL"`). Die Website wird im Link Support anfordern angegeben, der im Dialogfeld Über der Dashboarderweiterung zu finden ist.

Erweiterungen verweisen auf externe JavaScript-Bibliotheken, wie beispielsweise die jQuery-Bibliothek oder API-Bibliotheken von Drittanbietern. Validieren Sie, dass die URL für die externen Bibliotheken auf einen vertrauenswürdigen Ort für die Bibliothek verweist. Wenn die Erweiterung beispielsweise auf die jQuery-Bibliothek verweist, vergewissern Sie sich, dass sich die Bibliothek auf einer Site befindet, die als standardmäßig und sicher gilt.

Alle Erweiterungen müssen zum Hosten ihrer Erweiterungen das HTTPS-Protokoll (`https://`) verwenden. Sie sollten die Quelldateien für die Erweiterung untersuchen, um sicherzustellen, dass die Verweise auf externe Bibliotheken ebenfalls HTTPS verwenden oder auf derselben Website wie die Erweiterung gehostet werden. Die einzige Ausnahme bezüglich der HTTPS-Anforderung liegt vor, wenn die Erweiterung auf demselben Computer wie Tableau gehostet wird (`http://localhost`).

So weit Ihnen dies möglich ist, sollten Sie den Code und dessen Funktion verstanden haben. Versuchen Sie insbesondere zu verstehen, wie der Code Anfragen an externe Sites erstellt und welche Informationen in der Anfrage gesendet werden. Überprüfen Sie vor allem, ob die von Benutzern bereitgestellten Daten validiert werden, um Cross-Site Scripting zu verhindern.

### Grundlegendes zum Datenzugriff

Tableau-Erweiterungen arbeiten in erster Linie mit den zusammengefassten, aggregierten Daten, die in einem Arbeitsblatt oder Dashboard dargestellt werden. Die Tableau-Erweiterungs-API stellt jedoch Methoden bereit, die auf die zugrunde liegenden Daten zugreifen können, wenn die Erweiterung angibt, dass sie vollständigen Datenzugriff benötigt. Mit diesen Methoden kann auf die Namen der aktiven Tabellen und Felder in der Datenquelle, die zusammenfassenden Beschreibungen der Datenquellenverbindungen und die zugrunde liegenden Daten in einem Arbeitsblatt zugegriffen werden. Wenn eine Erweiterung eine dieser Methoden in einer Ansicht verwendet, muss der Entwickler der Erweiterung in der Manifestdatei (`.trex`) angeben, dass für die Erweiterung eine vollständige Datenberechtigung erforderlich ist. Die Deklarierung sieht dann wie folgt aus.

```

<permissions>
   <permission>full data</permission>
</permissions>
```

Tableau verwendet diese Deklarierung, um zur Laufzeit eine Eingabeaufforderung einzublenden, damit Benutzer die Möglichkeit haben, diesen Zugriff zuzulassen oder nicht. Wenn die Erweiterung eine dieser Methoden verwendet, ohne dass in der Erweiterungsmanifestdatei eine vollständige Datenberechtigung festgelegt ist, wird die Erweiterung zwar geladen, die Methodenaufrufe schlagen jedoch fehl.

Informationen dazu, wie eine Erweiterung auf Daten aus dem Dashboard zugreift, sowie Informationen zu den verwendeten JavaScript-Methoden finden Sie unter [Zugreifen auf zugrunde liegende Daten](https://tableau.github.io/extensions-api/docs/security/trex_data_access) in der Tableau-Erweiterungs-API. Wenn Sie nachvollziehen möchten, was die Erweiterung über die Daten herausfinden kann, können Sie die Dashboard-Beispielerweiterung [DataSources](https://github.com/tableau/extensions-api/tree/master/Samples/Dashboard/DataSources) (im [GitHub-Repository für die Tableau-Erweiterungs-API](https://github.com/tableau/extensions-api) verfügbar) verwenden, um zu überprüfen, welche Daten beim Aufrufen der Methode `getDataSourcesAsync()` offengelegt werden.

### Testen der Erweiterung in einer isolierten Umgebung

Tableau empfiehlt, wenn möglich, die Erweiterung in einer Umgebung zu testen, die von Ihrer Produktionsumgebung und etwaigen Benutzercomputern isoliert ist. Beispiel: Fügen Sie eine Dashboard- oder Visualisierungs-Erweiterung einer Zulassungsliste auf einem Testcomputer oder einem virtuellen Computer (VM) hinzu, auf dem eine Version von Tableau Server ausgeführt wird, die nicht für Produktionszwecke genutzt wird.

### Überwachen des von der Dashboarderweiterung erzeugten Datenverkehrs

Um sich ein Bild von möglichen Netzwerkaufrufen einer netzwerkfähigen Erweiterung zu machen, verwenden Sie Web-Debugging-Tools wie [Fiddler](http://www.telerik.com/fiddler), [Charles HTTP-Proxy](http://www.charlesproxy.com/) oder [Wireshark](https://www.wireshark.org/), um die von der Erweiterung gesendeten Anfragen und Antworten zu untersuchen. Stellen Sie sicher, dass Sie verstehen, welche Inhalte die Erweiterung anfordert. Untersuchen Sie den Datenverkehr, um sicherzugehen, dass die Erweiterung keine Daten oder Codes ausliest, die nicht direkt zu dem Zweck der Erweiterung in Bezug stehen.