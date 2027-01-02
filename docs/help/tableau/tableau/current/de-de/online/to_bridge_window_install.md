---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da7bc36d697eadc850411fae984e8c1a8fdc03a762b6dd19732cceead1bd2755
title: Installieren des Windows-Clients
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b27eeed17ab6f7b4d5e7a7a96ef2aadd44fd5f6a824d441719283c98f5021ab5
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Installieren des Windows-Clients

Für Windows-Installationen empfiehlt Tableau, den Bridge-Client auf einem dedizierten Computer hinter Ihrer Firewall zu installieren, damit er nicht mit Ressourcen aus anderen Anwendungen konkurriert.Es kann nur ein Client auf einem Computer installiert werden.

### Anforderungen für den Bridge-Client

Im Folgenden sind die Verwaltungs- und Zugriffsanforderungen für den Bridge-Client aufgeführt.

- Die Benutzeroberfläche des Bridge-Clients ist zum interaktiven Anmelden bei Tableau Cloud erforderlich.
- Ein _Benutzerprofil_ auf dem Startlaufwerk zum Speichern der Inhalte von `My Tableau Bridge Repository.`
- Der Anmeldebenutzer muss der lokale Administrator (oder ein entsprechendes Äquivalent) des Computers sein, um den Bridge-Client im Dienstmodus ausführen zu können.
- Zugriff auf den jeweiligen BS-Tresor für den aktuellen Anmeldebenutzer zum Speichern von:
    - Online-Server-Anmeldetoken, die für den aktuellen Anmeldebenutzer der Windows-Sitzung spezifisch sind.
    - Anmeldeinformationen für die Datenverbindung (einfache Anmeldeinformationen) für Remote-Extraktanfragen.

### Systemempfehlungen

Bridge ist für das Windows-Betriebssystem verfügbar.Der Client kann auch auf einem virtuellen Computer installiert werden.Informationen über die unterstützten Windows-Versionen sowie weitere Empfehlungen finden Sie auf der Seite [Planen der Bridge-Bereitstellung](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm).[Planen der Bridge-Bereitstellung](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm)

## Installieren von Bridge

Führen Sie zur Installation eines Windows Bridge-Clients die folgenden Schritte aus.Für die Installation und Verwendung des Clients benötigen Sie keinen Tableau-Produktschlüssel.

1. Laden Sie das Installationsprogramm von der [Downloads](https://www.tableau.com/de-de/support/releases/bridge)\-Seite auf der Tableau-Website herunter.Es wird empfohlen, die neueste auf der Seite aufgeführte Version herunterzuladen, um die aktuellen Sicherheits- und Funktionsupdates zu nutzen.
2. Führen Sie das Installationsprogramm aus.Sie können den Client über ein freigegebenes Windows-Dienstkonto installieren.
    
    Das zum Ausführen des Clients verwendete Konto ist das Konto, das zum Zeitpunkt der Konfiguration bei Windows angemeldet ist.
    
    Wenn der Client mit einem einzelnen lokalen Benutzerkonto eingerichtet ist, können Sie das Konto nicht in ein gemeinsames Dienstkonto ändern, ohne Bridge neu zu installieren.Um das Konto zu ändern, deinstallieren Sie Bridge als aktueller Benutzer, melden Sie sich beim gemeinsamen Dienstkonto an, und installieren und konfigurieren Sie Bridge dann neu.
    
    Für den Dienstmodus muss das Windows-Benutzerkonto Mitglied der lokalen Administratorengruppe auf dem Computer sein.Um dateibasierte Datenquellen zu aktualisieren, muss das Konto außerdem Domänenzugriff auf das gemeinsam genutzte Netzlaufwerk haben, auf dem die Dateidaten gehostet werden.
3. Akzeptieren Sie die Lizenzvereinbarung, wenn Sie hierzu aufgefordert werden, um die Installation fortsetzen zu können.
4. (Optional) Klicken Sie auf Anpassen, um die Installation anzupassen.Sie können jede der folgenden Optionen ändern:
    
    - **Installationsort**: Für die Installation des Clients können Sie ein anderes Installationsverzeichnis angeben.Sofern der Windows-Administrator die Standardprofileinstellungen des Benutzers nicht explizit geändert hat, befinden sich die TEMP-Verzeichnisse und Benutzerprofile auf dem Systemlaufwerk (z. B. C:), auch wenn der Bridge-Client auf einem separaten Laufwerk (z. B. D:) installiert ist.Dies ist ein wichtiger Aspekt für die Planung der Festplattenkapazität und -leistung.Weitere Informationen finden Sie unter [Planung des Festplattenspeichers für Windows](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm#disk-windows)
    - **Desktopverknüpfung erstellen:** Deaktivieren Sie dieses Kontrollkästchen, wenn Sie keine Desktopverknüpfung für Bridge wünschen.
    - **Startmenüverknüpfung erstellen:** Deaktivieren Sie dieses Kontrollkästchen, wenn Sie im Startmenü keine Verknüpfung für Bridge wünschen.
    - **Fehlerberichterstattung aktivieren:** Wenn Bridge ein Problem feststellt und unerwartet beendet wird, werden Absturz-Speicherauszugsdateien und -protokolle generiert und an Tableau gesendet.Wenn Sie keine Fehlerberichterstattung wünschen, deaktivieren Sie dieses Kontrollkästchen während der Installation.Diese Option können Sie jederzeit nach der Installation auch im Client deaktivieren (bzw. wieder aktivieren).Weitere Informationen finden Sie unter [Fehlerberichte](#error_reports).
5. Klicken Sie auf Installieren, um mit der Installation des Clients zu beginnen.

Nach der Installation des Clients starten Sie den Client durch Doppelklicken auf die Bridge-Desktopverknüpfung oder über Tableau Desktop (sofern auf demselben Computer wie Bridge installiert).

### Der Ordner "Eigenes Tableau Bridge-Repository"

Bei der Installation von Bridge wird auf dem Computer, auf dem der Client installiert wird, der Ordner **Eigenes Tableau Bridge-Repository** erstellt.Dieser Repository-Ordner enthält wichtige Unterordner wie **Logs** und **Configuration**, die Bridge für einen einwandfreien Betrieb benötigt.

Der Ordner wird im Dokumentordner erstellt: _\\Users\\<user>\\Documents\\My Tableau Bridge Repository_.

**Wichtig:** Es wird dringend empfohlen, den von Bridge als Repository verwendeten Ordner nicht zu ändern.

## Upgrade von Bridge

Wenn Sie stets die neueste Version von Bridge verwenden, stehen Ihnen immer die aktuellen Funktionen, Sicherheitsaktualisierungen und Leistungsverbesserungen zur Verfügung.Wählen Sie je nach Umgebung und Redundanzbedarf eine der drei folgenden Upgrade-Methoden aus.

### Methode 1: Paralleles Upgrade (empfohlen)

Verwenden Sie diese Methode für Pools mit einem einzigen Bridge-Client, wenn Sie Ausfallzeiten minimieren und einen Fallback-Zustand sicherstellen müssen.Hierbei wird die neue Version auf einer separaten Hardware installiert.

**So führen Sie ein paralleles Upgrade durch:**

1. **Installieren des neuen Clients**: Installieren Sie den aktuellen Tableau Bridge-Client auf einer neuen Maschine (siehe Abschnitt [Installieren von Bridge](https://help.tableau.com/current/online/de-de/to_bridge_install.htm)).
2. **Verbinden mit dem Pool**: Fügen Sie diesen neuen Client demselben Pool hinzu, dem auch Ihr vorhandener Client zugeordnet ist.(Siehe [Konfigurieren von Pools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm)).
3. **Anhalten des alten Clients**: Halten Sie auf der alten Maschine den Bridge-Client an:

- Bei Ausführung im **Dienstmodus**: Ändern Sie in der linken unteren Ecke den Modus in **Anwendung**, um sicherzustellen, dass der Dienst vollständig gestoppt wird.
- Wählen Sie **Einstellungen** > **Beenden**.

1. **Validieren**: Überwachen Sie Ihre Bridge-Aufträge, um sicherzustellen, dass der neue Client stabil ist.
2. **Außer Betrieb setzen**: Nachdem die Stabilität gewährleistet ist, entfernen Sie den alten Client aus dem Pool:

- Öffnen Sie die Pool-Einstellungen in Tableau Cloud, identifizieren Sie die alte Maschine und klicken Sie auf **Löschen**.

- **Bereinigen**: Warten Sie vor dem Außerbetriebsetzen oder Wiederverwenden der alten Hardware, bis die Dauer des Extraktaktualisierungs-Timeouts abgelaufen ist (standardmäßig 24 Stunden).

### Methode 2: Upgrade eines Pools mit mehreren Clients

Wenn Ihr Pool bereits mehrere aktive Clients enthält, können Sie aufgrund der inhärenten Redundanz des Pools ohne zusätzliche Hardware ein Upgrade vornehmen.

**So führen Sie ein sicheres Upgrade durch:**

1. **Upgrade eines einzelnen Clients**: Wählen Sie eine Maschine im Pool aus und befolgen Sie die Schritte weiter unten unter **Nicht-paralleles Upgrade**.
2. **Isolieren zum Testen**: Nachdem der erste Client aktualisiert und wieder online ist, stoppen Sie vorübergehend die anderen (älteren) Clients im Pool, um die Ausführung der Aufträge über die neue Version zu erzwingen.

**Hinweis:** Um die Clients anzuhalten, wechseln Sie vom Modus **Dienst** in den Modus **Anwendung**, und wählen Sie dann **Einstellungen** > **Beenden** aus.

1. **Überwachen**: Überprüfen Sie den Zustand der Bridge-Aufträge auf dem aktualisierten Client.
2. **Vervollständigen des Pools**: Sobald die Stabilität bestätigt ist, wiederholen Sie den Upgrade-Prozess auf den verbleibenden Maschinen im Pool.

### Methode 3: Nicht-paralleles Upgrade (einzelne Maschine)

Wenn Sie keine separate Hardware verwenden können und auf der vorhandenen Maschine ein Upgrade vornehmen müssen, führen Sie diese Schritte aus.

**Warnung:** Bridge-Aufträge werden während dieses Prozesses nicht ausgeführt, und Sie haben keinen parallelen Vergleich zur Stabilität.

**So führen Sie ein Upgrade auf einer einzelnen Maschine durch**:

1. **Beenden des aktuellen Clients**: \* Wenn der Client im **Dienstmodus** ausgeführt wird, wechseln Sie zuerst in den Modus **Anwendung**, um den Hintergrunddienst zu beenden.

- Wählen Sie **Einstellungen** > **Beenden**.

1. **Installieren des Upgrades**: Führen Sie das Installationsprogramm für die neue Tableau Bridge-Version aus.Dadurch wird die vorhandene Version überschrieben, wobei Ihre Konfiguration beibehalten wird.
2. **Neustart**: Nach der Installation wird der Client automatisch gestartet.Wenn Sie zuvor den **Dienstmodus** verwendet haben, schalten Sie zurück auf **Anwendung**.

### Überprüfung nach dem Upgrade

Überprüfen Sie unabhängig von der verwendeten Methode nach dem Upgrade immer Folgendes:

- **Modus**: Der Client muss sich im richtigen Modus befinden (Dienst vs. Anwendung).
- **Status**: Der Client muss in der Bridge-Benutzeroberfläche „Verbunden“ und „Bereit“ anzeigen.
- **Zeitüberschreitungen**: Informationen zu Clients, die entfernt wurden, finden Sie in Ihren [dataSourceRefreshSettings](https://help.tableau.com/current/online/de-de/to_sync_change_computer_site.htm), wenn Sie die standardmäßige Zeitüberschreitung von 24 Stunden angepasst haben.

## Fehlerberichte

Sie können dazu beitragen, Bridge zu verbessern, indem Sie zulassen, dass Fehlerberichte automatisch an Tableau gesendet werden.Fehlerberichte bestehen aus Absturz-Speicherauszugsdateien, die an Tableau gesendet werden, wenn der Bridge-Client bei einem Absturz unerwartet beendet werden muss.Diese Dateien werden von Tableau zur Diagnose und Behebung von Problemen verwendet, die zu einer unerwarteten Beendigung des Programms führen.

**Wichtig:** Deaktivieren Sie diese Option, wenn Ihre Daten Datenschutzrichtlinien unterliegen.

### Inhalt eines Fehlerberichts

Das verschlüsselte Paket enthält die folgenden Dateien: Absturz-/Speicherauszugsdateien und Manifestdateien zum Absturz.

Die Dateien können die folgenden Daten enthalten:

- gerätespezifische InformationenBeispiele: Informationen zur Hardware, zum Betriebssystem, zur Domäne usw.
- Snapshot des Speicherinhalts zum Zeitpunkt des AbsturzesBeispiel: Für welche Datenquellen Extrakte aktualisiert wurden, für welche Datenquellen Live-Abfragen vorlagen usw.
- Daten, die Bridge zum Zeitpunkt des Absturzes verarbeitete, darunter auch kundenbezogene Informationen, die eventuell für die Fehlerbehebung benötigt werdenBeispiele: wer Bridge mit welcher Site verwendet, der Name des Clients, bei dem der Benutzer angemeldet ist, usw.

Informationen zur Behandlung sensibler Informationen durch Tableau finden Sie in der [Datenschutzerklärung von Tableau](https://www.tableau.com/de-de/privacy) auf der Tableau-Website.

### Konfigurieren der automatischen Fehlerberichterstattung

Sie können die automatische Fehlerberichterstattung von Bridge an zwei Stellen konfigurieren: während des Client-Installationsprozesses oder nach der Installation direkt im Client.

#### Aktivieren der automatischen Fehlerberichterstattung während der Clientinstallation

Die Option für die automatische Fehlerberichterstattung ist bei der Installation standardmäßig aktiviert.Sie können diese Option jedoch deaktivieren.

![Ein Tableau Bridge-Installationsbildschirm mit Optionen zum Erstellen von Desktopverknüpfungen und Aktivieren der Fehlerberichterstattung.](/tableau/current/de-de/online/de-de/Img/bridge_installer_error_reporting_WOdriver.png)

#### Deaktivieren der automatischen Fehlerberichterstattung im Client

Wenn Sie bei der Installation die Standardeinstellung beibehalten haben, später aber entscheiden, dass Sie keine automatische Fehlerberichterstattung wünschen, können Sie diese Option auch im Clientmenü deaktivieren.

![Das Einstellungsmenü von Tableau Bridge bietet die Möglichkeit, Fehlerberichte zu senden.](/tableau/current/de-de/online/de-de/Img/bridge_send_error_reports.png)

## Installieren von Bridge über die Befehlszeile

Als lokaler Administrator des Computers können Sie den Bridge-Client über die Befehlszeile installieren.

### Allgemeine Befehlszeilensyntax

Die Syntax zum Ausführen des Installationsprogramms für Bridge über die Befehlszeile lautet wie folgt:

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

Hinweise zur Syntax:

- Bei der Datei `tableau<installer_name>.exe` handelt es sich um das Clientinstallationsprogramm für das gewünschte Produkt und die gewünschte Version.
- Mit den Optionen legen Sie fest, wie der Installationsprozess ausgeführt wird.Beispielsweise, ob während der Installation eine Ausgabe angezeigt wird und ob Protokolldateien erstellt werden.
- Anhand der Eigenschafteneinstellungen werden Konfigurationseinstellungen angegeben, die während des Installationsvorgangs vorgenommen werden sollten.

#### Beispiel für den Installationsbefehl

Das folgende Beispiel zeigt einen Installationsbefehl mit Optionen und Eigenschaftseinstellungen.

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

Der Befehl muss aus dem Verzeichnis heraus ausgeführt werden, in dem sich die EXE-Datei befindet, oder Sie müssen den vollständigen Verzeichnispfad der EXE-Datei auf dem Computer angeben.Führen Sie das Installationsprogramm nicht von einem freigegebenen Verzeichnis in Ihrem Netzwerk aus.Laden Sie die EXE-Datei stattdessen in das Verzeichnis auf dem Computer herunter, in dem Sie den Client installieren möchten.

### Optionen und Eigenschaften im Installationsprogramm

In der Befehlszeile können Sie für das Installationsprogramm Optionen angeben.

#### Optionen des Installationsprogramms

Hinweise zu Optionen: 

- Jeder Option ist ein Schrägstrich (/) vorangestellt.
- Optionen müssen vor Eigenschaften stehen.

<table class="simple-table"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Option</th><th>Beschreibung</th></tr><tr><td><code>quiet</code></td><td>Das Installationsprogramm wird ausgeführt, ohne dass Meldungen (zum Status oder Installationsfortschritt) angezeigt oder Benutzerinteraktionen angefordert werden.Der Client wird nach Abschluss der Installation nicht automatisch gestartet.</td></tr><tr><td><code>passive</code></td><td>Beim Ausführen des Installationsprogramms werden Dialogfelder und Informationen zum Installationsstatus angezeigt.Der Benutzer wird jedoch zu keinen Eingaben aufgefordert.Der Client wird nach Abschluss der Installation automatisch gestartet.</td></tr><tr><td><code>norestart</code></td><td>Jegliche Versuche zum Neustarten werden unterdrückt.Standardmäßig fragt das Installationsprogramm vor einem Neustart nach, sofern Sie das Installationsprogramm nicht im stillen Modus ausführen.</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>Die Installationsinformationen werden unter dem angegebenen Pfad und in der angegebenen Datei gespeichert.Geben Sie den Pfad und Dateinamen an (z.&nbsp;B. <code>/log "c:\logs\logfile.txt"</code>).Die standardmäßige Protokolldatei ist das <code>%TEMP%</code>-Verzeichnis des Systems.</td></tr><tr><td><code>repair</code></td><td>Das Installationsprogramm wird ausgeführt, um die vorhandene Installation von Bridge zu reparieren.</td></tr><tr><td><code>h</code></td><td>Hilfe: Listet Optionen und Eigenschaften für das Installationsprogramm auf.</td></tr></tbody></table>

#### Eigenschaften des Installationsprogramms

Sie können in der Befehlszeile für das Installationsprogramm auch Eigenschaften angeben.

Hinweise zu Eigenschaften:

- Sämtliche dieser Eigenschaften können für die Erstinstallation des Clients verwendet werden.Zur Aktualisierung von Einstellungen nach der Erstinstallation können sie nicht verwendet werden.
- Bei Eigenschaftennamen wird zwischen Groß- und Kleinschreibung unterschieden.
- Rechts und links vom Gleichheitszeichen stehen keine Leerzeichen.
- Jeder Eigenschaftensatz wird mit einem Leerzeichen vom nächsten getrennt.
- Die Eigenschaften müssen nach den Optionen angegeben werden.

<table class="simple-table" style="width: 100%;"><colgroup><col title="1" style="width: 22%;"><col title="2" style="width: 40%;"><col></colgroup><tbody><tr><th>Eigenschaft</th><th>Beschreibung</th><th>Wert</th></tr><tr><td><code>ACCEPTEULA</code></td><td>Die Lizenzvereinbarung für Endbenutzer akzeptieren.Zur Installation von Bridge im unbeaufsichtigten (Quiet-)Modus muss diese Option auf <code>1</code> gesetzt sein.</td><td>1=Akzeptieren<br>0=Nicht akzeptieren (Standardeinstellung)</td></tr><tr><td><code>CRASHDUMP</code></td><td>Sie können dazu beitragen, Bridge zu verbessern, indem Sie diese Option auf "1" setzen. Bei einem Absturz des Clients werden dann automatisch Fehlerberichte an Tableau gesendet.Weitere Informationen finden Sie unter <a href="#error_reports" class="xref">Fehlerberichte</a>.</td><td>1=Ja (Standardeinstellung)<br>0=Nein</td></tr><tr><td><code>DESKTOPSHORTCUT</code></td><td>Erstellt eine Desktop-Verknüpfung.</td><td>1=Ja (Standardeinstellung)<br>0=Nein</td></tr><tr><td><code>DRIVERDIR</code></td><td>Mit dieser Option können Sie das Installationsverzeichnis für die Datenbanktreiber angeben, wenn Sie nicht das Standardverzeichnis verwenden möchten.Über diese Option wird das Verzeichnis sowie ein Registry-Eintrag unter "HKEY_LOCAL_MACHINE\" erstellt.Standardmäßig werden Treiber im Verzeichnis "C:\Program Files/Tableau/Drivers" installiert.</td><td>Ein Pfad, z.&nbsp;B. <code>D:\Drivers</code></td></tr><tr><td><code>INSTALLDIR</code></td><td><p>Hiermit geben Sie ein vom Standard abweichendes Installationsverzeichnis an.</p><p>Wenn Sie ein benutzerdefiniertes Installationsverzeichnis angeben und künftige Versionen im gleichen Verzeichnis installiert werden sollen, müssen Sie für die Installation dieser Version ein versionsspezifisches Unterverzeichnis angeben.Andernfalls müssen Sie zunächst die vorherige Version deinstallieren.</p><p>Die parallele Installation mehrerer Versionen im selben Unterverzeichnis wird nicht unterstützt.</p></td><td>Ein Pfad, z.&nbsp;B. <code>D:\Software\Tableau Bridge</code>.</td></tr><tr><td><code>SKIPAPPLICATIONLAUNCH</code></td><td>Setzen Sie diese Option auf "1", wenn die neue Anwendung nach Abschluss der Installation nicht automatisch geöffnet werden soll.Diese Option betrifft nur die manuelle Installation.Für die unbeaufsichtigte Installation gilt diese Option nicht, da sich Tableau Bridge bei Verwendung dieser Option nicht automatisch öffnet.</td><td>1=Ja<br>0=Nein (Standardeinstellung)</td></tr><tr><td><code>STARTMENUSHORTCUT</code></td><td>Erstellt einen Tableau Bridge-Eintrag im Windows-Startmenü.</td><td>1=Ja (Standardeinstellung)<br>0=Nein</td></tr></tbody></table>

## Deinstallieren von Bridge

Vor der Installation einer neueren Version müssen frühere Versionen des Bridge-Clients nicht deinstalliert werden. Sie können jedoch Bridge 2018.2 und höher deinstallieren, wenn sie es nicht länger auf Ihrem Computer benötigen.

In der Regel wird der Client über die Windows-Systemsteuerung deinstalliert.

Alternativ können Sie Bridge wie folgt auch über die Befehlszeile deinstallieren.

1. Öffnen Sie die Eingabeaufforderung als Administrator.
2. Führen Sie den folgenden Befehl an dem Ort aus, an dem die .exe installiert wurde:
    
    `tableau<installer_name>.exe /uninstall /quiet`