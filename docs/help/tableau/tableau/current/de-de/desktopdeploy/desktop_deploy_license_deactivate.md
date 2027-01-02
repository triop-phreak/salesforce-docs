---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b099d2e30ba062c4764e149f119843d916a1027ff202f7b4ad6f01e3d1fa44d0
title: Konfigurieren von virtuellem Desktop-Support
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_license_deactivate.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ab3dd856ba6337d48b2e1dae469b471a8610edeb394a6d548850711a13375c7
description: Configure virtual desktop support to optimize Tableau for non-persistent virtual desktops.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von virtuellem Desktop-Support

Unterstützung für virtuelle Desktops ist ein optionales Feature von Tableau Desktop 10.5 (und höher) und Tableau Prep Builder 2018.2.1 (und höher). Es gibt Ihnen die Möglichkeit, Ihre Installationen von Tableau für nicht persistente virtuelle Desktops oder für Computer, die regelmäßig mit einem neuen Image versehen werden, zu optimieren. Der Authorization-to-Run (ATR)-Dienst ermöglicht es dem Tableau-Lizenzserver, die Aktivierungslimits und Deaktivierungen der virtuellen Maschinen (VMs) zu verwalten.

Ab Version 2020.1 kann der virtuelle Desktop für Anmeldungsbasierte Lizenzverwaltung konfiguriert werden (keine Product Keys erforderlich). Dies ist die bevorzugte und häufig die erforderliche Methode für eine virtuelle Bereitstellung von Tableau Desktop, wenn Endbenutzern keine Product Keys ausgestellt werden. Weitere Information finden Sie unter [Aktivierung von Tableau mit der Login-basierten Lizenzverwaltung](https://help.tableau.com/current/online/de-de/license_lblm.htm).

Wenn die Unterstützung für virtuelle Desktops aktiviert ist, werden Tableau Anmeldungsbasierte Lizenzverwaltung\-Lizenzkapazitäten oder Schlüssel-Leases automatisch zurückgegeben, wenn sie nach einer bestimmten Zeit nicht mehr genutzt werden. Das bedeutet, dass Sie den Anmeldungsbasierte Lizenzverwaltung\-Lease oder einen Produktschlüssel nicht manuell aktualisieren oder deaktivieren müssen. Tableau muss mit Tableau Server oder Tableau Cloud für Anmeldungsbasierte Lizenzverwaltung kommunizieren. Wenn Sie weiterhin Produktschlüssel verwenden, müssen Tableau Desktop\-Clients regelmäßig eine Verbindung zum Internet herstellen, um mit dem gehosteten Lizenzdienst zu kommunizieren.

Ohne Unterstützung für virtuelle Desktops bleibt eine aktivierte Tableau-Lizenz oder ein Anmeldungsbasierte Lizenzverwaltung\-Lizenz-Lease so lange in Verwendung, bis die Lizenzdauer abläuft oder die Lizenz deaktiviert wird, was einen Fehler bei der maximalen Aktivierung verursacht. Die Verwendung der Unterstützung für virtuelle Desktops mit häufig wiederverwendeten VMs oder regelmäßig wiederhergestellten Computern bedeutet, dass die VM zurückgegeben wird und die Aktivierung für eine künftige Aktivierungsanforderung wieder zu Anmeldungsbasierte Lizenzverwaltung hinzugefügt wird. Virtual Desktop verwaltet die Anmeldungsbasierte Lizenzverwaltung\-Aktivierung oder die Produktschlüssel-Aktivierung, wodurch der Fehler bei der maximalen Aktivierung vermieden wird, wenn diese mit der richtigen Aktivierungsdauer konfiguriert wird.

## Funktionsweise des Supports für virtuelle Desktops

Wenn Unterstützung für virtuelle Desktops aktiviert ist, kontaktiert Tableau Desktop oder Tableau Prep Builder regelmäßig einen von Tableau gehosteten ATR-Dienst (Authorization to Run, Ausführungsautorisierung), um anhand der zugehörigen Lizenz zu überprüfen, dass die Ausführung von Tableau autorisiert ist. Wenn der virtuelle Desktop so konfiguriert ist, dass er ebenfalls Anmeldungsbasierte Lizenzverwaltung nutzt, fungieren Tableau Cloud und Tableau Server als Proxys für den ATR-Dienst, um zu überprüfen, ob Tableau für die Ausführung mit einem gültigen Tableau Cloud\- oder Tableau Server\-Creator-Benutzer autorisiert ist.

Der ATR-Dienst überprüft die Lizenz oder ob der Benutzer ein gültiger Creator-Benutzer ist sowie die Länge des Autorisierungsfensters. Solange diese Kommunikation erfolgreich ist, wird Tableau ohne Auswirkungen auf den Benutzer ausgeführt. Die folgenden Diagramme zeigen den Kommunikationsprozess zwischen dem Client und den Lizenzierungskomponenten.

#### Unterstützung für virtuelle Desktops und ATR-Dienst ohne Anmeldungsbasierte Lizenzverwaltung

![Ein Diagramm, das den Kommunikationsprozess zwischen der Lizenz und den Lizenzierungskomponenten für die Unterstützung für virtuelle Desktops und den ATR-Dienst ohne Login-basierte Lizenzverwaltung zeigt.](/tableau/current/de-de/desktopdeploy/de-de/Img/virtual_desktop_without_lblm.png)

1. Tableau Desktop oder Tableau Prep Builder kontaktiert den ATR-Dienst, um zu überprüfen, ob Tableau Desktop oder Tableau Prep Builder ausgeführt werden darf.
2. Der ATR-Dienst kontaktiert den Tableau-Lizenzierungsdienst, um die Gültigkeit der Lizenz zu überprüfen.
3. Der ATR-Dienst bestimmt die Länge der Berechtigung zum Ausführen des Fensters.
4. Wenn gültig, ermöglicht Ihnen der ATR-Dienst die Verwendung Tableau Desktop oder Tableau Prep Builder.

#### Anmeldungsbasierte Lizenzverwaltung mit Tableau Cloud

![Ein Diagramm, das den Kommunikationsprozess zwischen der Lizenz und den Lizenzierungskomponenten für die Login-basierte Lizenzverwaltung mit Tableau Cloud zeigt.](/tableau/current/de-de/desktopdeploy/de-de/Img/virtual_desktop_online_lblm.png)

#### Anmeldungsbasierte Lizenzverwaltung mit Tableau Server

![Ein Diagramm, das den Kommunikationsprozess zwischen der Lizenz und den Lizenzierungskomponenten für die Login-basierte Lizenzverwaltung mit Tableau Server zeigt.](/tableau/current/de-de/desktopdeploy/de-de/Img/virtual_desktop_server_lblm.png)

1. Installieren Sie Tableau Desktop oder Tableau Prep Builder und wählen Sie **Aktivieren mit Ihren Anmeldeinformationen** aus. Melden Sie sich bei Ihrer Tableau Cloud\- oder Tableau Server\-Site an.
2. Tableau Cloud oder Tableau Server überprüft, ob Sie ein Creator sind. Wenn nicht, erhalten Sie eine Fehlermeldung. Wenn ja, kommuniziert Tableau Cloud oder Tableau Server mit dem ATR-Dienst.
3. Der ATR-Dienst gibt einen ATR-Lease an Tableau Cloud oder Tableau Server zurück.
4. Tableau Cloud oder Tableau Server stellt eine ATR-Lease für Tableau Desktop oder Tableau Prep Builder zum Abschluss der Aktivierung bereit.

### Angeforderte Dauer

Standardmäßig hat eine Tableau Desktop\- oder Tableau Prep Builder\-Instanz einen 14-tägigen Autorisierungszeitraum, in dem die Ausführung autorisiert ist. Nach der anfänglichen Initialisierung könnten Sie demnach Tableau für 14 Tage ohne Netzwerkverbindung verwenden, bevor die Aktivierung abläuft. Die Autorisierungsüberprüfungen werden regelmäßig versucht. Bei jeder erfolgreichen Überprüfung wird der Autorisierungszeitraum auf seine vollständige Länge zurückgesetzt. Dies geschieht ohne Auswirkung auf Sie, sofern keine fehlerhaften Überprüfungen vorliegen und der Zeitraum bald abläuft. In diesem Fall wird Ihnen in einer Warnung mitgeteilt, dass Sie Tableau mit dem Netzwerk verbinden müssen, damit die Autorisierung bestätigt werden kann. Die 14-Tage-Standardeinstellung ist in der Regel kein guter Wert für die Bereitstellung eines virtuellen Desktops, auf dem Sie bei jeder Verwendung eine neue VM erhalten. Weitere Informationen finden Sie unter [Einstellungen zur angeforderten Dauer](#Requested_duration_settings).

Die Länge des Autorisierungszeitraums wird anhand des Werts der angeforderten Dauer bestimmt. Standardmäßig beträgt die angeforderte Dauer 14 Tage (1.209.600 Sekunden), aber Sie können dies so konfigurieren, dass eine Anpassung an Ihre Umgebung vorgenommen wird – je nachdem, wie oft ein Benutzer eine neue VM erhält oder ob Tableau Desktop persistent ist.

**Hinweis**: Wenn Sie sowohl Tableau Desktop als auch Tableau Prep Builder verwenden, wird bei der Festlegung der angeforderten Dauer für Tableau Desktop dieselbe Dauer für Tableau Prep Builder und umgekehrt festgelegt.

#### Einstellungen zur angeforderten Dauer

Die angeforderte Dauer wird in Sekunden festgelegt. Die minimale angeforderte Dauer, die Sie festlegen können, beträgt 4 Stunden (14.400 Sekunden). Demgegenüber beträgt das Maximum sechs Monate (15.552.000 Sekunden). Als Richtlinie für die Einstellung der angeforderten Dauer für Ihre Benutzer gelten folgende Empfehlungen:

- Für die meisten nicht freigegebenen Computer, insbesondere für solche, die gelegentlich auch mehrere Wochen offline sind, empfiehlt sich eine angeforderte Dauer zwischen drei und sechs Monaten (7.776.000 bis 15.552.000 Sekunden). Durch die längere Dauer kann der Benutzer Tableau über einen erweiterten Zeitraum weiterhin ohne Internetverbindung verwenden.
- Bei Computern, für die etwa einmal monatlich ein neues Image erstellt wird, empfiehlt sich eine angeforderte Dauer von 30 Tagen (2.592.000 Sekunden).
- Bei virtuellen Desktops, die jede Nacht recycelt werden, sollte die angeforderte Dauer mindestens 4 Stunden betragen (14.400 Sekunden). Bei dieser Einstellung können Sie Ihre Produktaktivierungen (entweder Anmeldungsbasierte Lizenzverwaltung oder einen Produktschlüssel) jeden Morgen wiederverwenden Außerdem müssen Sie ihn dann abends vor dem Recycling der virtuellen Desktops nicht deaktivieren.

### Virtuelle Computer und Product Keys

Der Vorteil der Verwendung des Supports für virtuelle Desktops besteht darin, dass Sie für Umgebungen, in denen die zugehörigen VMs regelmäßig recycelt werden, eine Dauer festlegen können, die kurz genug ist, dass die Lizenzaktivierung abläuft, bevor der Desktop wiederverwendet wird. Demzufolge verwenden Sie nicht alle Ihre Aktivierungen. Sie müssen weiterhin den Product Key eingeben, um Tableau auszuführen, nachdem der Desktop recycelt wurde. Anmeldungsbasierte Lizenzverwaltung kann die Endbenutzererfahrung in diesem Szenario verbessern, indem anstelle der Eingabe eines Produktschlüssels eine Anmeldung in Tableau Cloud oder Tableau Server erfordert wird, um Tableau Desktop oder Tableau Prep Builder zu aktivieren.

**Hinweis:** Bei Verwendung eines virtuellen Desktops mit Subscription-Lizenzen können Sie Ihre Produktschlüssel nicht aktualisieren. Um ein Abonnement zu erneuern oder Änderungen an Lizenzen vorzunehmen, müssen Sie den neuen Produktschlüssel im Tableau-Kundenportal identifizieren und aktivieren.

## Verwendung des Supports für virtuelle Desktops

Wenn Sie nicht Anmeldungsbasierte Lizenzverwaltung nutzen, ist die Unterstützung für virtuelle Desktops eine Opt-in-Funktion, d. h., Sie müssen die Funktion aktivieren, um sie nutzen zu können (sie ist standardmäßig deaktiviert). Wenn Sie Anmeldungsbasierte Lizenzverwaltung verwenden, ist der von Tableau verwaltete Lizenzdienst (ATR) standardmäßig aktiviert, aber die ATR-Dauer und zusätzliche Installations-Flags müssen für die Unterstützung von Virtual Desktop festgelegt werden. Wie Sie den virtuellen Desktop aktivieren können, wenn Sie Anmeldungsbasierte Lizenzverwaltung nicht verwenden, hängt davon ab, ob Sie Tableau auf einem Windows- oder einem Mac-Computer ausführen:

Auf einem Windows-Computer können Sie die Unterstützung für virtuelle Desktops wie folgt aktivieren und konfigurieren:

- Bei der Installation von Tableau Desktop und Tableau Prep Builder per Befehlszeile mithilfe von „install“-Switches zum Aktivieren der Unterstützung für virtuelle Desktops und zum Angeben einer angeforderten Zeitdauer.
- Nach der Installation, indem die Windows-Registrierung zum Aktivieren der Unterstützung für virtuelle Desktops und zum Angeben einer angeforderten Dauer bearbeitet wird.

Auf einem Mac können Sie den Support für virtuelle Desktops wie folgt aktivieren und konfigurieren:

- Nach der Installation von Tableau Desktop und Tableau Prep Builder mithilfe der Befehle `sudo defaults write`.

### Tableau Desktop und Tableau Prep Builder unter Windows

Es gibt drei Methoden zum Festlegen Flags für virtuelle Desktops:

#### Unterstützung für virtuelle Desktops bei der Installation aktivieren

Führen Sie die `.exe`\-Datei des Installationsprogramms in der Befehlszeile des Computers als Administrator aus und legen Sie die empfohlenen Flags wie folgt fest, um eine optimale Endbenutzererfahrung zu gewährleisten:

- `ATRENABLED=1` (wenn Produktschlüssel verwendet werden)
- `ATRREQUESTEDDURATIONSECONDS=14400` (niedrigster zulässiger Aktivierungsrückgabewert)
- `SILENTLYREGISTERUSER="true"`
- `SYNCHRONOUSLICENSECHECK='true"`

Geben Sie den Schalter `ATRENABLED` mit an, wenn Anmeldungsbasierte Lizenzverwaltung nicht verwendet wird (Version 2019.4 und früher, oder manuell deaktiviert). Der Switch `ATRENABLED` ist nicht erforderlich, wenn Anmeldungsbasierte Lizenzverwaltung für Tableau Desktop konfiguriert ist.

Der Standardwert von `ATRREQUESTEDDURATIONSECONDS` beträgt 14 Tage. Weitere Informationen über das `ATRREQUESTEDDURATIONSECONDS`\-Flag finden Sie unter [Einstellungen zur angeforderten Dauer](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_license_deactivate.htm).

Das `SILENTLYREGISTERUSER`\-Flag verhindert die Registrierungsaufforderung auf jeder neuen VM, die auf ähnliche Weise bereitgestellt wird, und `SYNCHRONOUSLICENSECHECK` unterbindet die Meldung, dass sich die Lizenz bei jeder neuen VM geändert hat.

Wenn Sie die MSI-Dateien extrahieren müssen, befolgen Sie die Anweisungen unter [Extrahieren und Ausführen des Windows-Installationsprogramms (MSI)](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm#msi).

Sie müssen den Befehl von dem Verzeichnis aus ausführen, in dem sich die `.exe`\-Datei befindet oder den vollständigen Pfad zum Speicherort der `.exe`\-Datei auf dem Computer angeben. Führen Sie das Einrichtungsprogramm nicht von einem freigegebenen Verzeichnis in Ihrem Netzwerk aus. Laden Sie die `.exe`\-Datei stattdessen auf den Computer herunter, von dem aus Sie die Installation vornehmen.

`ATRREQUESTEDDURATIONSECONDS` hat eine Einstellung von mindestens 4 Stunden (14.400 Sekunden). Das folgende Beispiel zeigt den Befehl des Windows-Installationsprogramms, über den die automatische Lizenzdeaktivierung aktiviert wird und der auf eine Zeitspanne von 12 Stunden (43.200 Sekunden) eingestellt ist:

`tableauDesktop-64bit-2022-1-0.exe /quiet /norestart ACCEPTEULA=1 ATRENABLED=1` `ATRREQUESTEDDURATIONSECONDS=43200 SILENTLYREGISTERUSER="true" SYNCHRONOUSLICENSECHECK="true"`

oder

`tableauPrepBuilder-64bit-2022-1-2.exe /quiet /norestart ACCEPTEULA=1 ATRENABLED=1` `ATRREQUESTEDDURATIONSECONDS=43200 SILENTLYREGISTERUSER="true" SYNCHRONOUSLICENSECHECK="true"`

Beim Erstellen eines Primär-Image für eine große virtuelle Bereitstellung sind die oben genannten Einstellungen angemessen, und es sollte keine Aktivierung per Produktschlüssel abgeschlossen werden. Wenn Sie eine neue virtuelle Maschine verwenden, gibt jeder Endbenutzer den Produkt Key ein oder meldet sich an Tableau Desktop oder Tableau Prep Builder an, wenn Anmeldungsbasierte Lizenzverwaltung aktiviert ist.

#### Unterstützung für virtuelle Desktops durch Bearbeiten der Registrierung aktivieren

Falls Tableau Desktop oder Tableau Prep Builder bereits installiert ist, können Sie Unterstützung für virtuelle Desktops noch aktivieren, indem Sie die Windows-Registrierung bearbeiten, um einen Eintrag für `ATREnabled` hinzuzufügen. Um die Standarddauer zu ändern, für die eine Lizenzaktivierung autorisiert ist, können Sie einen Eintrag für `ATRREQUESTEDDURATIONSECONDS` hinzufügen.

1. Erstellen Sie auf dem Computer, auf dem Tableau Desktop oder Tableau Prep Builder ausgeführt wird, als Administrator eine Sicherung der Registrierungsdatei, bevor Sie Änderungen daran vornehmen.
2. Bearbeiten Sie die Registrierung und erstellen Sie in `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau` eine neue Hive mit dem Namen `ATR` und den folgenden Werten:
    
    - **Name**: Fügen Sie einen Zeichenfolgenwert mit dem Namen `ATREnabled` hinzu.
    - **Daten**: Fügen Sie den Wert `1` hinzu.
    
    - **Name**: Fügen Sie einen Zeichenfolgenwert mit dem Namen `ATRRequestedDurationSeconds` hinzu.
    - **Daten**: Fügen Sie die Anzahl an Sekunden hinzu, um die Dauer festzulegen. Fügen Sie beispielsweise den Wert `43200` hinzu, um eine Dauer von 12 Stunden festzulegen.
    
    In der nachfolgenden Abbildung wird dargestellt, wie die Hive `ATR` im Registrierungs-Editor aussieht.

![Die ATR-Struktur im Registrierungs-Editor.](/tableau/current/de-de/desktopdeploy/de-de/Img/license_auto_deactivate.png)

4. Starten Sie Tableau neu, damit die Änderungen wirksam werden.

#### Unterstützung für virtuelle Desktops mithilfe des atr-Tools aktivieren

Falls Tableau Desktop oder Tableau Prep Builder bereits installiert ist, können Sie Unterstützung für virtuelle Desktops noch von der Windows-Eingabeaufforderung aus aktivieren. Das Programm atrdiag.exe befindet sich im \\bin-Verzeichnis für Windows und ist ein Tool, das für den virtuellen Desktop sowie für die Anmeldungsbasierte Lizenzverwaltung\-Einstellungen spezifisch ist. Das atrdiag.exe-Programm kann über die ausgewählten Werte berichten, die Konfigurationseinstellungen für virtuelle Desktops ändern und eine Ersteinrichtung des virtuellen Desktops vornehmen. Wenn der technische Support von Tableau erforderlich ist, ist die Bereitstellung der Ausgabe aus dem atr-Tool häufig hilfreich.

**Hinweis:** Tableau Prep Builder muss auf dem gleichen Computer mit Tableau Desktopinstalliert sein, damit „atrdiag.exe“ mit Tableau Prep Builder verwendet werden kann.

1. Melden Sie sich auf dem Computer, auf dem Tableau Desktop ausgeführt wird, als Administrator an.
2. Navigieren Sie an einer Eingabeaufforderung in das Verzeichnis, in dem Tableau Desktop installiert ist:
    
    `cd C:\Program Files\Tableau\<version>\bin`
3. Aktivieren Sie über die Eingabeaufforderung den ATR-Dienst:
    
    `atrdiag.exe -enableATRFeature`
4. Legen Sie die Dauer in Sekunden fest, für die die Lizenzaktivierung autorisiert ist. (Fügen Sie beispielsweise den Wert 43200 hinzu, um eine Dauer von 12 Stunden festzulegen.)
    
    `atrdiag.exe -setDuration 43200`
5. Starten Sie Tableau neu, damit die Änderungen wirksam werden.

#### Unterstützung für virtuelle Desktops mithilfe des atr-Tools deaktivieren

Wenn Sie das Unterstützungs-Feature für virtuelle Desktops nicht mehr verwenden möchten, können Sie es deaktivieren.

1. Fahren Sie auf dem Computer, auf dem Sie Unterstützung für virtuelle Desktops deaktivieren möchten, Tableau Desktop herunter.
2. Öffnen Sie die Windows-Eingabeaufforderung als Administrator, und navigieren Sie dann in das Verzeichnis, in dem Tableau Desktop installiert ist:
    
    `cd C:\Program Files\Tableau\<version>\bin`
3. Führen Sie über die Eingabeaufforderung den folgenden Befehl aus, um den ATR-Dienst zu deaktivieren:
    
    `atrdiag.exe -disableATRFeature`
4. Führen Sie über die Eingabeaufforderung den folgenden Befehl aus:
    
    `atrdiag.exe -deleteAllATRs`
5. Starten Sie Tableau Desktop.
6. Klicken Sie im Dialogfeld Lizenz wurde geändert auf Beenden.
7. Starten Sie Tableau neu, damit die Änderungen wirksam werden.
8. Klicken Sie im Menü Hilfe auf Produktschlüssel verwalten , um zu überprüfen, ob Sie den Produktschlüssel deaktivieren können.

### Tableau Desktop und Tableau Prep Builder auf einem Mac

#### Aktivieren durch Aktualisierung der Präferenzendatei

Zum Aktivieren von Unterstützung für virtuelle Desktops auf einem Mac führen Sie die folgenden Befehle in einem Terminal-Fenster aus, und installieren oder starten Sie Tableau Desktop oder Tableau Prep Builder dann neu:

`sudo defaults write /Library/Preferences/com.tableau.ATR ATREnabled "1"`

`sudo defaults write /Library/Preferences/com.tableau.ATR ATRRequestedDurationSeconds -string "43200"`

## Fehlerbehebung bei virtuellen Desktops

Wenn bei der Konfiguration oder Verwendung von virtuellen Desktops Probleme auftreten, können Sie mithilfe des Diagnosetools für virtuelle Desktops (atrdiag) Diagnoseinformationen über den Computer sammeln, auf dem Tableau Prep Builder oder Tableau Desktop ausgeführt wird.

Sie können überprüfen, ob der virtuelle Desktop aktiviert ist, und den Wert anzeigen, der für die angeforderte Dauer in Sekunden für die Aktivierung von Tableau Desktop festgelegt wurde. Die Werte für TTL-Start und TTL-Ende spiegeln die aktuelle Leasinglizenz wider, die auf der virtuellen Maschine (VM) mit Tableau Desktop verwendet wird. Mithilfe der unten angegebenen Befehle wird der Status Ihrer Installation der Unterstützung für virtuelle Desktops erfasst. Dabei ist es unerheblich, ob Sie Tableau Desktop oder Tableau Prep Builder installiert haben.

### Fehler: Lizenzinformationen haben sich geändert

Bei Verwendung eines virtuellen Desktops wird möglicherweise bei jedem Start einer neuen VM für Tableau Desktop oder Tableau Prep Builder die Fehlermeldung angezeigt, dass sich Ihre Lizenzinformationen geändert haben. Dieser Fehler erzwingt einen Neustart, bei dem Sie dann aufgefordert werden, Tableau Desktop erneut zu registrieren. Dieser Fehler tritt auf, weil der ATR-Dienst ein neues Token sendet, das mit dem Lizenz-Cache nicht übereinstimmt.

Um dies zu verhindern, können Sie die Optionen `SYNCHRONOUSLICENSECHECK` und `SILENTLYREGISTERUSER` mit dem Installationsprogramm in Windows verwenden. Beispiel:

`tableau-setup-std-tableau-2020 SYNCHRONOUSLICENSECHECK="true" SILENTLYREGISTERUSER="true" ATRREQUESTEDDURATIONSECONDS=14400`

oder

`tableauDesktop-64bit-2020-1-0.exe /quiet /norestart ACCEPTEULA=1 ATRREQUESTEDDURATIONSECONDS=14400 ACTIVATIONSERVER=http://<tableau_online_site_url> SYNCHRONOUSLICENSECHECK="true" SILENTYLYREGISTERUSER="true"`

### Erfassen der Diagnose für virtuelle Desktops unter Windows

1. Öffnen Sie eine **Eingabeaufforderung** als Administrator.
2. Navigieren Sie mithilfe des folgenden Befehls zum Verzeichnis der Tableau-Binärdateien (`\bin`):
    
    `cd Program Files\Tableau\Tableau <version>\bin`
    
    Beispiel:
    
    `cd Program Files\Tableau\Tableau 2022.4\bin`
3. Führen Sie den folgenden Befehl aus:
    
    `atrdiag.exe`
    
    So speichern Sie die Ausgabe optional in einer Datei:
    
    `atrdiag.exe > AtrOutput.txt`

### Erfassen der Diagnose für virtuelle Desktops auf einem Mac

1. Öffnen Sie die **Terminal**\-App.
2. Navigieren Sie mithilfe des folgenden Befehls zu dem Verzeichnis, das das **atrdiag**\-Tool enthält:
    
    `cd "/Applications/Tableau Desktop <version>.app/Contents/MacOS"`
    
    Beispiel:
    
    `cd "/Applications/Tableau Desktop 2022.4.app/Contents/MacOS"`
3. Führen Sie den folgenden Befehl aus:
    
    `./atrdiag`
    
    So speichern Sie die Ausgabe optional in einer Datei:
    
    `./atrdiag > AtrOutput.txt`

Weitere Informationen zum Beheben von Problemen bei einer Tableau Desktop\-Installation finden Sie unter [Fehlerbehebung für Ihre Installation von Tableau Desktop oder Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_troubleshoot.htm) oder [Fehlerbehebung für die Lizenzierung von Tableau Desktop oder Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_troubleshoot_licensing.htm).