---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e509874153044a51e13211698d2a7803851545f81b4c4d5c3c5cd6e6983de2c
title: Fehlerbehebung für Ihre Installation von Tableau Desktop oder Tableau Prep Builder
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_troubleshoot.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa264a690c2be971246cf8bca12ff6c60dc18805ea92574b9cffeb80a79cabec
description: Troubleshoot Tableau Desktop and Prep Builder installation issues like internet and memory errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung für Ihre Installation von Tableau Desktop oder Tableau Prep Builder

Beim Installieren von Tableau Desktop oder Tableau Prep Builder verläuft die Installation möglicherweise nicht immer plangemäß. In diesem Artikel finden Sie Informationen zur Behebung von Problemen, die möglicherweise auftreten können, sowie Vorschläge zu deren Behebung.

## Suche in der Support-Knowledge Base

Damit Sie die Antwort auf Ihre Fragen schnell finden, können Sie die Tableau Knowledge Base durchsuchen. Die Knowledge Base enthält Verfahren zur Fehlerbehebung, mit denen Sie Probleme lösen können, beschreibt bekannte Probleme, die bereits behoben wurden, und gibt Antworten auf häufig gestellte Fragen.

1. Um nach Artikeln zur Fehlerbehebung zu suchen, rufen Sie die [Knowledge Base](https://www.tableau.com/de-de/support/knowledgebase) auf.
2. Geben Sie eine Beschreibung ein.
3. Wählen Sie auf der Seite "Support" auf der Registerkarte "Quelle" die Option Knowledge Base.

![Ein Formular mit Feldern zum Filtern der Ergebnisse nach Produkt, Version, Quelle und Thema.](/tableau/current/de-de/desktopdeploy/de-de/Img/desktop_deploy_kb_choose.png)

## Reparatur einer Installation (nur Windows)

Bei der Reparatur einer Installation wird ein neuer Build der gleichen Version über die bestehende Installation installiert. Bei der Reparatur einer Installation wird die Software in einem funktionsfähigen Zustand gehalten, indem geänderte Dateien überschrieben und fehlende Dateien neu installiert werden.

So führen Sie eine Reparatur einer Installation durch:

1. Gehen Sie zu Systemsteuerung > Programme > Programme und Funktionen.
2. Wählen Sie das Tableau-Programm aus der Liste aus.
3. Klicken Sie mit der rechten Maustaste auf Deinstallieren/Ändern.
4. Klicken Sie im daraufhin angezeigten Fenster zum Ändern der Einstellungen auf Reparieren und lassen Sie den Reparaturvorgang ablaufen.

## Erstellen eines Installationsprotokolls

Wenn Sie mit dem Tableau-Support zusammenarbeiten, fordert dieser möglicherweise Protokolldateien von Ihrer Installation an. Tableau Desktop oder Tableau Prep Builder kann ein Protokoll des Installationsvorgangs speichern. Für das Tableau-Installationsprogramm für Windows und Mac ist die Protokollierung standardmäßig aktiviert. Standardmäßig werden Protokolldateien unter Windows im Temp-Ordner des Benutzers (der in der Umgebungsvariablen `%temp%` festgelegte Speicherort) und auf dem Mac im Verzeichnis `/private/var/log` gespeichert. Sie sollten die Protokolldateien für den Installationsvorgang aufbewahren, um Sie bei der Problembehebung zu unterstützen, sofern etwas schiefläuft. Wenn dies der Fall ist, können Sie die Protokolldatei prüfen und nach Einträgen suchen, die `Error` oder `Fail` aufweisen, damit Sie das Problem herausfinden können.

**Hinweis:** Bei der Protokollierung auf der `DEBUG`\-Ebene werden beim Start von Tableau alle Umgebungsinformationen erfasst. Das bedeutet, dass vertrauliche Informationen in einer Umgebungsvariablen in ein Protokoll aufgenommen werden können. Die Protokollierung auf der Standardstufe `INFO` sammelt nur sichere Umgebungsinformationen.

Gehen Sie wie folgt vor, wenn Sie den Speicherort oder den Namen von Protokolldateien ändern oder prüfen möchten, ob die Protokollierung aktiviert ist: Die Protokollierung muss aktiviert sein, bevor Sie mit der Installation beginnen.

1. Laden Sie das Installationsprogramm herunter (`.exe`\-Datei).
2. Öffnen Sie ein Befehlszeilenfenster als ein Administrator.
3. Navigieren Sie zu dem Verzeichnis, in das Sie die Installationsdatei heruntergeladen haben.
4. Führen Sie den folgenden Befehl aus:
    
    `_<installer>_ /log "_<log_file_path_and_name>_"`
    
    Ersetzen Sie `_installer_` durch den Namen der Tableau-Installationsprogrammdatei, und ersetzen Sie `_log_file_path_and_name_` durch den Pfad und Namen der Datei, wo die Installationsprotokolldatei gespeichert werden soll.
    
    Beispiel:
    
    `tableauDesktop-64bit-2021-3-1.exe /log "C:\Users\henryw\Desktop\install.txt"`.

## Problembehebung bei internen Fehlern

Für Tableau Desktop und Tableau Prep Builder sind bestimmte Firewall- und Proxyeinstellungen erforderlich, um Kartenansichten sowie Webseiten zu laden und um Lizenzanforderungen zu verarbeiten. Wenn Sie einen der folgenden Fehler finden, muss der Administrator des Organisationsnetzwerks Änderungen an den Netzwerkwebproxy- und Firewallkonfigurationseinstellungen vornehmen.

- Für den Lizenzierungsprozess ist eine Offline-Aktivierung erforderlich.
- Kartenansichten sind in Tableau Desktop leer.
- Webseiten in Dashboards können nicht geladen werden.
- Die Onlinekarte kann nicht geladen werden.

Informationen zur Konfiguration des Internetzugangs für Tableau Desktop finden Sie unter [Erforderliche Adressen, Proxys und Ports](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_proxy.htm)

## Beheben von Arbeitsspeicherfehlern

Wenn für Tableau nicht genügend Arbeitsspeicher vorhanden ist, wird ein Fehler über unzureichenden Arbeitsspeicher angezeigt. Die folgenden Faktoren können sich beim Verwenden von Tableau Desktop oder Tableau Prep Builder auf den Arbeitsspeicher auswirken.

- Die Version von Tableau Desktop.
    
    - Wenn Sie mit 64 Bit Tableau Desktop auf einem Windows-Betriebssystem mit 64 Bit installieren, kann Tableau auf bis zu 8 TB an Arbeitsspeicher zugreifen.
- Die Größe und der Typ der Daten, die Sie analysieren. Beispielsweise kann eine große Kreuztabelle mit vielen Spalten und Millionen an Zeilen mit Werten oder eine Ansicht, die viele Markierungen zeigt, den Arbeitsspeicher auslasten.
- Andere Anwendungen, die auf dem Computer ausgeführt werden
- Das Betriebssystem auf dem Computer

### Möglichen Lösungen

Zum Beheben von Problemen hinsichtlich des unzureichenden Arbeitsspeichers sollten Sie in Erwägung ziehen, Ihr Betriebssystem oder die Tableau-Version auf einen 64-Bit-Computer hochzurüsten. Dadurch kann Tableau auf mehr Arbeitsspeicher zugreifen.

Sie können auch die Daten in Ihren Arbeitsmappen und die Art und Weise prüfen, wie Sie Daten aggregieren, wenn Sie sie in Ansichten anzeigen. Anstelle viele Zeilen mit Werten anzuzeigen, wofür viele Bildlaufvorgänge zum Prüfen der Daten erforderlich sind, sollten Sie in Erwägung ziehen, Zusammenfassungsdaten anzuzeigen. Tableau Desktop ist effektiver und verwendet weniger Arbeitsspeicher, wenn die Daten in der Ansicht weniger detailliert sind und Ihnen und anderen stattdessen erlauben, bestimmte Bereiche im Detail zu untersuchen.

Weitere Informationen zum Optimieren der Arbeitsmappenleistung finden Sie unter [Optimieren der Arbeitsmappenleistung](https://help.tableau.com/current/pro/desktop/de-de/help.htm#performance_tips.htm) in der Tableau-Hilfe.

## Fehlerbehebung beim Installieren von Tableau Desktop Free Edition

Wenn Sie Tableau Desktop Free Edition kostenlos auf einem Computer installieren, auf dem zuvor eine lizenzierte Version von Tableau Desktop installiert war und Login-basierte Lizenzverwaltung (LBLM) verwenden, wird Ihnen nach der Installation möglicherweise nicht die Option „Tableau kostenlos verwenden“ angezeigt. Wenn dies der Fall ist, können Sie LBLM auf dem Computer deaktivieren – die Option sollte daraufhin angezeigt werden.

## Problembehebung beim Öffnen oder Speichern von Dateien auf einem Dell-Computer (nur Tableau Desktop)

Wenn Sie auf einem Dell-Computer Tableau Desktop installiert haben, auf dem auch eine ältere Version der Anwendung Dell Backup and Recovery (DBAR) installiert ist, kann Tableau beim Öffnen oder Speichern einer Arbeitsmappe oder beim Zugriff auf eine Datenquelle unerwartet geschlossen werden. Das liegt daran, dass Dell Backup and Recovery das Öffnen und Speichern in der 64-Bit-Version von Tableau Desktop stört. Informationen zum Beheben dieses Problems finden Sie im Artikel [Fehler "Tableau funktioniert nicht mehr" beim Öffnen oder Speichern einer Datei auf einem Dell-Computer](http://kb.tableau.com/articles/issue/error-tableau-has-stopped-working-opening-or-saving-file-on-a-dell?lang=de-de) in der Tableau Knowledge Base.

## Problembehebung bei Wartungsaktualisierungen (nur Tableau Desktop)

Tableau stellt regelmäßig für alle unterstützten Tableau Desktop\-Versionen Wartungsaktualisierungen bereit. In der folgenden Tabelle werden die Gründe aufgeführt, weshalb Wartungsaktualisierungen möglicherweise für eine bestimmte installierte Version von Tableau Desktop nicht installiert werden.

<table class="simple-table"><tbody><tr><th>Ursache</th><th>Beschreibung</th><th>Lösung</th></tr><tr><td>Ihre Produktwartung ist möglicherweise abgelaufen.</td><td>Sie können Support- und Wartungsdienste erwerben, um fortlaufend Zugriff auf Produktaktualisierungen, technischen Support usw. zu erhalten. Dieser Dienst muss jedoch verlängert werden.</td><td>Informationen über das Verlängern Ihrer Produktwartung finden Sie in den <a href="https://www.tableau.com/de-de/support/product-renewal-faqs" target="_blank">FAQs zur Produktwartung</a> auf der Tableau-Website.</td></tr><tr><td>Die Wartungsdaten für Ihren Product Key sind nicht auf dem neuesten Stand.</td><td>Wenn Sie wissen, dass Ihre Wartungsdienste auf dem aktuellem Stand sind, ist unter Umständen eine Aktualisierung des Wartungsstatus für Ihren Product Key erforderlich.</td><td>Um den Product Key mit den Daten des aktuellen Ablaufs des Wartungszeitraums zu aktualisieren, öffnen Sie <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> und wählen Sie <span class="uicontrol">Hilfe</span> &gt; <span class="uicontrol">Product Keys verwalten</span>.<p>Wählen Sie den Product Key, und klicken Sie dann auf <span class="uicontrol">Aktualisieren</span>. Schließen Sie <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, und starten Sie die Anwendung neu.</p><p>Wenden Sie sich an den Tableau-Support, wenn dies Ihr Problem nicht löst oder das Wartungsdatum nicht korrekt ist.</p></td></tr><tr><td>Es gibt eine Verzögerung zwischen der Wartungsversion und der Aufforderung, die Aktualisierung vorzunehmen.</td><td>Es kann eine Verzögerung von mehreren Tagen zwischen dem Zeitpunkt, an dem eine Wartungsversion erstmals verfügbar wird, und dem Zeitpunkt bestehen, an dem sie über den Produktaktualisierungsprozess verfügbar ist. Dadurch erhalten Benutzer und Administratoren Zeit zum Auswerten und Testen der Version in ihrer Umgebung, bevor sie sie installieren.</td><td>Wenn Sie nicht auf den automatischen Produktaktualisierungsprozess warten möchten, können Sie sich beim <a href="http://customer.tableau.com/" target="_blank">Kundenportal</a> von Tableau anmelden, um die neueste Wartungsversion herunterzuladen. Informationen zum Herunterladen von Produkten finden Sie unter <a href="https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm#installer" target="_blank" class="xref">Installieren über die Benutzeroberfläche</a> in dieser Anleitung.</td></tr><tr><td>Produktaktualisierungen sind deaktiviert.</td><td>Als Benutzer oder Administrator können Sie automatische Produktaktualisierungen deaktivieren. Dadurch können Sie steuern, wann Produktaktualisierungen auf den Computern verteilt werden. Wenn Sie diese Option deaktivieren, ist die Menüoption <span class="uicontrol">Automatische Produktaktualisierungen aktivieren</span> nicht mehr verfügbar. Darüber wird auch die Menüoption <span class="uicontrol">Auf Produktaktualisierungen prüfen</span> deaktiviert.</td><td>Wenn Sie Benutzer sind, öffnen Sie <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, navigieren Sie zu <span class="uicontrol">Hilfe</span> &gt; <span class="uicontrol">Einstellungen und Leistung</span> und deaktivieren Sie das Kontrollkästchen neben <span class="uicontrol">Automatische Produktaktualisierungen aktivieren</span>. Starten Sie Tableau anschließend neu. Wenn Ihr Administrator Produktupdates für Ihre Instanz von <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> deaktiviert hat, ist diese Option nicht verfügbar.<p>Als Administrator können Sie für Ihre Benutzer Produktaktualisierungen aktivieren oder deaktivieren. Details finden Sie im Thema über das <a href="https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_product_updates_admin.htm" class="xref">Steuern von Produktaktualisierungen für Tableau Desktop</a> in diesem Leitfaden.</p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ist weiterhin auf dem Computer geöffnet.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> sucht nur beim Start nach Aktualisierungen.</td><td>Beenden Sie den Vorgang, und starten Sie <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> neu. Wenn <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> neu gestartet wird, sucht es nach Produktupdates.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> kann den Tableau-Produktaktualisierungsserver nicht kontaktieren.</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> muss auf die Datei „TableauAutoUpdate.xml“ zugreifen können, um nach Produktupdates zu suchen.</td><td>Stellen Sie sicher, dass der Computer Zugriff auf die Datei "TableauAutoUpdate.xml" hat und die Datei keine Fehlermeldung anstelle der Tableau-Aktualisierungsinformationen enthält. Details finden Sie im Thema über das <a href="https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_product_updates_admin.htm" class="xref">Steuern von Produktaktualisierungen für Tableau Desktop</a> in diesem Leitfaden.</td></tr></tbody></table>