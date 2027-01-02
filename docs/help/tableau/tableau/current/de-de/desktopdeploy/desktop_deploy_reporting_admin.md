---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 288ef4a0ac926eca0ab5e5378a0bf03399101fbc259c40416b4b9b29fdc21d30
title: Verwalten der Tableau Desktop-Lizenznutzung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_reporting_admin.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_reporting_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 389678ff42f274fb018dd176b30e03a3a267f1f437c76132bd4ceda320127f7d
description: Configure Tableau Desktop license usage reporting to send data to Tableau Server.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten der Tableau Desktop-Lizenznutzung

Konfigurieren Sie Reporting zur Tableau Desktop\-Lizenznutzung, um Nutzungsinformationen von individuellen Tableau Desktop\-Instanzen zu sammeln und an die von Ihnen angegebene Tableau Server-Instanz zu senden. Mithilfe der gesammelten Informationen können Sie die Tableau Desktop\-Lizenzen in Ihrer Organisation leichter verwalten. Informationen über das Verfolgen der Serverlizenznutzung finden Sie unter [Anzeigen von Serverlizenzen](https://help.tableau.com/current/server/de-de/view_licenses.htm) in der Tableau Server-Hilfe.

Tableau stellt die folgenden Tools bereit, mit denen Sie die Lizenzierung und Nutzung in Ihrer Organisation nachverfolgen und verwalten können.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Tool</td><td>Beschreibung</td></tr><tr><td>Kundenportal</td><td><p>Auf der <a href="http://customer.tableau.com/" target="_blank">Kundenportalseite</a> der Tableau-Website können Sie Product Keys erwerben und Registrierungsinformationen für Product Keys, die Ihren Benutzern zugewiesen sind, verwalten und anzeigen. Sie können Ihr Tableau-Konto im Auftrag Ihrer Organisation verwalten, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Installationspakete herunterladen und aktuelle und vorherige Fallinteraktionen öffnen und mit dem technischen Supportteam von Tableau verwalten.</p><p>Über das Portal werden keine ausführlichen Nutzungsdaten bereitgestellt. Sie können jedoch gemäß den im Portal verfügbaren Benutzerregistrierungsdatensätzen bestimmen, wer Tableau-Installationen in Ihrer Organisation installiert hat.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Reporting</td><td><p>Für <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (ab Version&nbsp;10.0) können Sie <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Reporting so konfigurieren, dass Nutzungsinformationen an eine Tableau Server-Instanz gemeldet werden, die in Ihrer Organisation ausgeführt wird. Dieses Feature ist nur für Kunden gedacht, die Produktschlüssel verwenden, nicht für Kunden, die <span class="mc-variable Variables.IBA_lowercase variable">Anmeldungsbasierte Lizenzverwaltung</span> verwenden.</p><p>Mittels <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Reporting werden Informationen von einzelnen <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Instanzen erfasst und an Tableau Server gesendet, wo Sie Verwaltungsansichten verwenden können, um die Nutzung nachzuverfolgen und Berichte dazu zu erstellen.</p><p>Durch das Konfigurieren von <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> zum Melden von Nutzungsinformationen können Sie auch validieren, ob die im Portal angezeigten Produktschlüssel/Registrierung-Paare mit den aktivierten <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>/Benutzer-Paaren in Ihrer Organisation übereinstimmen. Weitere Informationen finden Sie im Thema über das <a href="#enable" class="xref">Aktivieren und Konfigurieren von Tableau Desktop-Reporting</a>. Informationen über das Verfolgen der Serverlizenznutzung finden Sie unter <a href="https://help.tableau.com/current/server/de-de/view_licenses.htm" target="_blank">Anzeigen von Serverlizenzen</a> in der Tableau Server-Hilfe.</p></td></tr><tr><td>Unterstützung für virtuelle Desktops</td><td><p>Sie können <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> (ab Version&nbsp;10.5) so konfigurieren, dass eine Lizenz nach einem vorab definierten Zeitraum automatisch deaktiviert wird. Diese Funktion soll Unternehmen unterstützen, die nicht-persistente virtuelle Desktops verwenden, die möglicherweise häufig recycelt werden und jedes Mal eine neue Aktivierungsanforderung verursachen.</p><p>Wenn Sie Ihre <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Instanzen für die automatische Aktivierungsrückgabe konfigurieren, werden, wenn eine VM wiederverwendet oder ein Computer mit einem neuen Image versehen wird, alle für diese VM oder diesen Computer aktivierten Lizenzen oder <span class="mc-variable Variables.IBA_lowercase variable">Anmeldungsbasierte Lizenzverwaltung</span>-Leasingverträge automatisch nach einem festgelegten Zeitraum zurückgegeben, sodass Sie die Möglichkeit haben, einen anderen Computer zu aktivieren.</p><p>Informationen zum Konfigurieren der Unterstützung für virtuelle Desktops finden Sie unter <a href="https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_license_deactivate.htm" class="xref">Konfigurieren von virtuellem Desktop-Support</a>.</p></td></tr><tr><td>Login-basierter Lizenznutzungsbericht</td><td><p>Sie können die login-basierte Lizenznutzung für <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> oder Tableau Server ansehen. Der Bericht zeigt Aktivierungen, aktuell verwendete Creator-Plätze, nicht verwendete Creator-Plätze und wann ein Creator-Platz zuletzt verwendet wurde. Weitere Informationen zum Aktivieren der anmeldebasierten Lizenzverwaltung finden Sie unter <a href="https://help.tableau.com/current/server/de-de/license_lblm.htm" target="_blank">Anmeldebasierte Lizenzverwaltung</a>.</p></td></tr></tbody></table>

## Aktivieren und Konfigurieren von Tableau Desktop\-Reporting

Tableau Desktop\-Reporting ist standardmäßig deaktiviert. Zum Verwenden der Funktion müssen Sie wie folgt vorgehen:

1. Aktivieren Sie die Berichterstellung für Tableau Server.
2. Konfigurieren Sie Tableau Desktop\-Installationen für das Melden an eine oder mehrere Tableau Server-Instanzen.

### Schritt 1: Aktivieren der Berichterstellung für Tableau Server

Ein Tableau Server-TSM-Administrator kann die Berichterstellung mithilfe der TSM-Webschnittstelle oder über eine Befehlszeile mithilfe der TSM-Befehlszeile aktivieren. Dazu müssen Sie nur eines der folgenden Verfahren anwenden.

#### Verwenden der TSM-Webschnittstelle

1. Öffnen Sie TSM in einem Browser:
    
    https://<TSM-Computername>:8850 Weitere Informationen finden Sie unter [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm) in der Server-Hilfe.
2. Klicken Sie auf der Registerkarte Konfiguration auf Benachrichtigungen, und klicken Sie dann auf Ereignisse.
3. Aktivieren Sie unter **Serverzustandsüberwachung** das Kontrollkästchen **Tableau Desktop\-Lizenzberichterstattung aktivieren**. Dadurch wird Tableau Server für die Desktop-Berichterstellung konfiguriert.
4. Klicken Sie nach der Eingabe Ihrer Konfigurationsdaten auf Ausstehende Änderungen speichern.
5. Klicken Sie oben auf der Seite auf Ausstehende Änderungen:
    
    ![Die Symbolleiste von Tableau Server Manager, in der angezeigt wird, dass es ausstehende Änderungen gibt.](/tableau/current/de-de/desktopdeploy/de-de/Img/tsm-ui-pending-changes-btn.png)
6. Klicken Sie auf Änderungen anwenden und neu starten.

#### Verwenden der TSM-Befehlszeile

Um Reporting an Tableau Server zu aktivieren, verwenden Sie die folgenden `tsm`\-Befehle auf jeder Tableau Server-Instanz, an die Tableau Desktop Berichte senden soll:

tsm configuration set -k features.DesktopReporting -v true 
tsm pending-changes apply 
tsm restart

Weitere Informationen zur Verwendung von `tsm` finden Sie unter [tsm-Befehlszeilenreferenz](https://help.tableau.com/current/server-linux/de-de/tsm.htm) in der Tableau Server-Hilfe.

### Schritt 2: Konfigurieren von Desktop für die Berichterstellung

Es gibt zwei Möglichkeiten, um Tableau Desktop für das Reporting von Lizenzinformationen zu konfigurieren:

**Während der Installation oder erneuten Installation (nur unter Windows)**

- Wenn Sie Tableau auf einem Windows-Computer installieren, können Sie anhand der Eigenschaften der Installationsbefehle die Tableau Server-Instanz festlegen, an die die Berichte gesendet werden, und ein abweichendes Intervall für die Berichterstattung festlegen.
- Über die Eigenschaft `REPORTINGSERVER` werden eine oder mehrere Tableau Server-Instanzen definiert, an die im Rahmen der Lizenzberichterstattung Informationen gesendet werden. Wenn Sie eine Instanz von Tableau Server angeben möchten, verwenden Sie die normalerweise zum Herstellen einer Verbindung mit dem Server verwendete URL (einschließlich des Ports, sofern es sich nicht um den Standardport 80 handelt).
    
    Wenn Tableau Server SSL verwendet, müssen Sie der URL `https://` voranstellen. Verwenden Sie andernfalls `http://`.
- Über die Eigenschaft `SCHEDULEREPORTINTERVAL` wird das Intervall in Sekunden festgelegt, das Tableau für die Berichterstattung an den oder die Server verwendet.

**Beispiel**

Mit dem folgenden Befehl wird Tableau Desktop installiert und so konfiguriert, dass Berichte in einem zweistündigen Intervall an zwei Tableau Server-Instanzen gesendet werden.

Eine Instanz (`http://mytableau`) verwendet den Standardport und nicht SSL. Die andere Instanz (`https://mytableau02`) verwendet SSL und Standard-Port 443:

tableau-setup-std-x64.exe /quiet ACCEPTEULA=1 SCHEDULEREPORTINTERVAL=7200 REPORTINGSERVER="https://mytableau02,http://mytableau"

Weitere Informationen zur Verwendung der Befehlszeileneigenschaften finden Sie unter [Installieren über die Befehlszeile](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm).

**Nach der Installation**

- Fügen Sie einen Windows-Registrierungsschlüssel (`ReportingServer`) oder einen `.plist`\-Dateiwert auf dem Mac (`com.tableau.ReportingServer.plist`) mit der Adresse von einer oder mehreren Tableau Server-Instanzen hinzu, an die die Lizenzinformationen gesendet werden sollen.
- Sie können die Tableau Desktop\-Instanz so konfigurieren, dass Reportinginformationen an bis zu sechs unterschiedliche Server gesendet werden. Außerdem besteht die Möglichkeit, die Registrierungs- oder PLIST-Datei zu bearbeiten und ein vom Standardwert abweichendes Intervall für die Berichterstattung festzulegen.
    
    Weitere Informationen finden Sie unter [Aktivieren von Tableau Desktop-Reporting nach der Installation](#update) in diesem Thema.

Wenn Sie die Registrierung oder PLIST-Datei aktualisieren, nachdem Tableau Desktop installiert wurde, müssen Sie Tableau Desktop neu starten, damit die Änderungen übernommen werden.

## Aktivieren von Tableau Desktop\-Reporting nach der Installation

Wenn Tableau Desktop bereits in Ihrer Organisation bereitgestellt ist und das Reporting-Feature verwendet werden soll, müssen Sie den Registrierungsschlüssel bzw. den `.plist`\-Dateiwert auf jedem Computer aktualisieren, auf dem Tableau Desktop installiert ist.

### Windows

1. Erstellen Sie auf dem Computer, auf dem Tableau Desktop ausgeführt wird, als Administrator eine Sicherung der Registrierungsdatei, bevor Sie Änderungen daran vornehmen.
2. Öffnen Sie den Registrierungseditor, und erweitern Sie `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau`. Bearbeiten Sie dann die Registrierung, um einen neuen Schlüssel mit der Bezeichnung `ReportingServer` und den folgenden Werten zu erstellen:
    
    - **Name**: Fügen Sie einen Zeichenfolgenwert mit dem Namen `Server` hinzu.
    - **Daten**: Tragen Sie die URL(s) der Tableau Server-Instanzen ein, an die die Tableau Desktop\-Instanz die Reportingdaten senden soll. Geben Sie bei Bedarf auch das Protokoll (`http` oder `https`) und die Portnummer an. Trennen Sie mehrere Adressen jeweils durch ein Komma (,). Sie können bis zu sechs Adressen hinzufügen. Alle Adressen, die nach der sechsten folgen, werden ignoriert.
        
        Beispiel: Der folgende `Server`\-Wert konfiguriert Tableau Desktop so, dass Berichte an zwei Tableau Server-Instanzen gesendet werden. Die erste, `https://mytableau02`, ist für SSL konfiguriert und hört auf den Standard-Port 443. Die zweite, `http://mytableau`, verwendet kein SSL und hört auf dem Standardport 80.
        
        `https://mytableau02,http://mytableau`
    - **Name**: Fügen Sie einen Zeichenfolgenwert mit dem Namen `ScheduleReportInterval` hinzu.
    - **Daten**: Fügen Sie das Intervall (in Sekunden) hinzu, in dem Tableau Desktop Berichte an den Server senden soll.
        
        Beispiel: Der `ScheduleReportInterval`\-Wert `14400` konfiguriert Tableau Desktop so, dass alle vier Stunden Berichte gesendet werden.
    
    Die Abbildung unten zeigt, wie die `Server`\- und `ScheduleReportInterval`\-Schlüssel im Registrierungseditor aussehen.

![Die Schlüssel "Server" und "Schedule Report Interval" im Registrierungs-Editor.](/tableau/current/de-de/desktopdeploy/de-de/Img/license_reporting_server.png)

4. Starten Sie Tableau neu, damit die Änderungen wirksam werden.

### Mac

#### Aktualisieren der Datei ".plist" unter "/Library/Preferences"

1. Erstellen Sie eine Sicherung der Datei `.plist`, bevor Sie Änderungen daran vornehmen.
2. Machen Sie den Speicherort `/Library/Preferences` mit dem folgenden Befehl sichtbar:
    
    `defaults write com.apple.finder AppleShowAllFiles YES`
3. Erstellen Sie eine `com.tableau.ReportingServer.plist`\-Datei unter `/Library/Preferences`, in der Sie einen `Server`\-Schlüssel für die Adresse des Servers festlegen, an den die Tableau Desktop\-Instanz Berichte senden soll, sowie einen `scheduleReportInterval`\-Schlüssel für die Häufigkeit (in Sekunden), mit der Tableau Desktop Berichte an die Server senden soll.
    
    **Beispiel:**
    
    Eine `.plist`\-Datei, die für das Senden von Informationen in einem vierstündlichen Intervall an zwei Server (`https://mytableau02` und `http://mytableau`) konfiguriert ist.
    
    <?xml version="1.0" encoding="UTF-8"?>
    <!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
    <plist version="1.0">
      <dict>
        <key>Server</key>
        <string>https://mytableau02,http://mytableau</string>
        <key>scheduleReportInterval</key>
        <string>14400</string>
      </dict>
    </plist>
4. Starten Sie Tableau neu, damit die Änderungen wirksam werden.

#### Aktualisieren der Datei ".plist" über die Befehlszeile

1. Erstellen Sie eine Sicherung der Datei `.plist`, bevor Sie Änderungen daran vornehmen.
2. Öffnen Sie als Administrator ein Terminalfenster, und legen Sie mithilfe der folgenden Befehle die Adresse des Servers fest, an den die Tableau Desktop\-Instanz Berichte senden soll, sowie eine `scheduleReportInterval`\-Zeichenfolge für die Häufigkeit (in Sekunden), mit der Tableau Desktop Berichte an die Server senden soll.
    
    **Beispiel:**
    
    Senden von Informationen in einem vierstündlichen Intervall an zwei Server (`https://mytableau02` und `http://mytableau`):
    
    `sudo defaults write /Library/Preferences/com.tableau.ReportingServer Server -string "https://mytableau02,http://mytableau"`
    
    `sudo defaults write /Library/Preferences/com.tableau.ReportingServer scheduleReportInterval -string "14400"`
    
    **Wichtig:** Verschieben Sie die oben angeführten Beispiele nicht per Kopieren und Einfügen in das Terminal. Geben Sie sie manuell ein, um einen Fehler zu vermeiden.
3. Starten Sie Tableau neu, damit die Änderungen wirksam werden.

## Anzeigen der Tableau Desktop\-Nutzung und der Ablaufinformationen auf Tableau Server

Nachdem Sie Tableau Desktop\-Instanzen für das Reporting konfiguriert haben, sendet dieses Feature Nutzungsinformationen an Tableau Server. Wenn Sie die Berichterstellung für Tableau Server aktiviert haben, können Sie die Tableau Desktop\-Verwaltungsansicht zur Lizenznutzung verwenden, um Lizenznutzungsdaten anzuzeigen.

![Eine Tabelle mit Ablaufinformationen zu Testlizenzen sowie unbefristeten und befristeten Lizenzen.](/tableau/current/de-de/desktopdeploy/de-de/Img/adminview_desktop_expiration.png)

Die Verwaltungsansicht zur Tableau Desktop\-Lizenznutzung beantwortet beispielsweise die folgenden Fragen:

- Welche Arten von Lizenzen sind in Ihrem Unternehmen installiert?
- Welche Benutzer besitzen Tableau-Lizenzen?
- Welche Lizenzen werden am häufigsten verwendet, welche am wenigsten?
- Welche Lizenzen sind abgelaufen oder werden bald ablaufen?
- Wann sind Wartungserneuerungen in Ihrem Unternehmen fällig?

In der Verwaltungsansicht können Sie außerdem starke Nutzung erkennen, und Sie können ermitteln, ob bestimmte Benutzer noch nicht mit Tableau gearbeitet haben und eine zusätzliche Schulung benötigen.

Weitere Informationen erhalten Sie unter [Desktop-Lizenznutzung](https://help.tableau.com/current/server/de-de/adminview_desktop_license_usage.htm) und [Ablauf der Desktop-Lizenz](https://help.tableau.com/current/server/de-de/adminview_desktop_license_expiration.htm) in der Tableau Server-Hilfe.

## Anzeigen der anmeldebasierten Lizenznutzung

Sie können die anmeldebasierte Lizenznutzung für Tableau Cloud oder Tableau Server anzeigen. Der Bericht zeigt Benutzer, Hosts, Benutzerrolle, Produkt, Version, Aktivierungen, aktuell verwendete Creator-Plätze, nicht verwendete Creator-Plätze und wann ein Creator-Platz zuletzt verwendet wurde. Sie können die Daten der letzten 30 Tage bis maximal 183 Tage einsehen.

So zeigen Sie die Verwaltungsansicht zur Anmeldungsbasierte Lizenzverwaltung\-Lizenznutzung an:

1. Klicken Sie in Tableau Cloud oder Tableau Server im Navigationsbereich auf Site-Status.
    
    ![Site-Statusseite, die eine Liste von Dashboards anzeigt, die die Site-Aktivität überwachen.](/tableau/current/de-de/desktopdeploy/de-de/Img/lblm.png)
2. Klicken Sie auf der Seite "Site-Status" auf Anmeldebasierte Lizenznutzung.
3. Optional. Auf dem Berichtsbildschirm können Sie das Zeitfenster ändern, um anzuzeigen, wann die Plätze zuletzt benutzt wurden, nach Aktionen und Benutzernamen filtern und nach Spalten sortieren.
    
    ![Beispiel eines Nutzungsberichts für anmeldebasierte Lizenzverwaltung.](/tableau/current/de-de/desktopdeploy/de-de/Img/lblm_usage_report.png)