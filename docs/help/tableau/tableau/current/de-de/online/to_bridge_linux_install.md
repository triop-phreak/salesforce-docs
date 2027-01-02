---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc4d33d595a266853faccb5dd21a065f9dfe48428fec58a0834702e25658119f
title: Installieren von Bridge für Linux für Container
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_linux_install.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_linux_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f75fee2cb15aa4e5430c367331957a4258af508a6a8936cce1441871cab19a6
description: Install Tableau Bridge for Linux in a Docker container.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Bridge für Linux für Container

Bridge für Linux bietet die Skalierbarkeit und die optimierten Verwaltungsfunktionen von containerisierten Arbeitslasten.In der folgenden Anleitung wird eine einfache Möglichkeit beschrieben, wie Bridge für Linux ausgeführt werden kann. Dabei wird davon ausgegangen, dass Sie über Grundkenntnisse zu Docker und den im Ökosystem verwendeten geläufigsten Begriffen verfügen.

## Installieren und Ausführen von Bridge über einen Docker-Container

Um Bridge unter Linux verwenden zu können, müssen Sie ein benutzerdefiniertes Docker-Image erstellen, das RPM-Paket installieren und dann Bridge im Container-Image ausführen.

Hinweise zur Installation:

- Sie können auf einem einzelnen Computer mehrere Bridge on Linux-Container bereitstellen.
- Serverlose Lösungen mit dynamischen IP-Adressen werden nicht unterstützt.
- Zeitpläne in älteren Bridge-Versionen werden nicht unterstützt.Weitere Informationen finden Sie unter[Migrieren von Bridge (Legacy) zu Online-Zeitplänen](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm).

### Voraussetzungen

- Installierte Docker Engine.Für das Basis-Image des Docker-Containers wird Bridge für Linux auf den folgenden Versionen unterstützt:
    
    - Amazon Linux 2023
    - Red Hat Enterprise Linux 8
    - Red Hat Enterprise Linux 9
    
    **Hinweis**: CentOS wird nicht unterstützt.
- Das aktuelle Tableau Bridge RPM-Paket auf der Seite [Downloads](https://www.tableau.com/de-de/support/releases/bridge) auf der Tableau-Website.
- Erfahrung mit dem Linux-Betriebssystem.
- Grundlegende Shell-Skripting-Kenntnisse.
- Docker-Erfahrung.
- [Persönliches Zugriffstoken](https://help.tableau.com/current/online/de-de/security_personal_access_tokens.htm) (Personal Access Token, PAT) oder [Unified Access Token](https://help.tableau.com/current/api/cloud-manager/de-de/docs/unified_access_tokens.html) (UAT) eines Tableau-Site-Administrators.Sie müssen für jeden Bridge-Client ein dediziertes PAT oder UAT verwenden.Tableau unterstützt 104 PAT-Token pro Benutzer.
- Wenn Ihr Bridge-Host eine Verbindung zu einer Remote-Freigabe herstellen soll, müssen Sie in Ihrer Docker-Datei einen Abschnitt für die UNC-Zuordnung erstellen.Siehe [Herstellen einer Verbindung zu flachen Dateien und dateibasierten Extrakten](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm#remote-share).
- Bridge für Linux unterstützt keine Zeitpläne in älteren Bridge-Versionen.[Migrieren von Bridge (Legacy)- zu Online-Zeitplänen](https://help.tableau.com/current/online/de-de/%3Chttps://help.tableau.com/current/online/de-de/to_sync_schedule.htm#Migrate from Bridge \(legacy\) to Online schedules>).

### Schritt 1: Erstellen Sie ein Bridge-Container-Image

Im Folgenden wird beschrieben, wie Sie ein Bridge-on-Linux-Basis-Image erstellen.Weitere Informationen finden Sie unter [Docker – Übersicht](https://docs.docker.com/get-started/overview/).[](https://docs.docker.com/get-started/overview/)

Wenn Docker installiert ist, ist der einzige Benutzer mit der Berechtigung zum Ausführen von Befehlen der Root-Benutzer.Docker-Befehle können mit `sudo` oder von einem Benutzer ausgeführt werden, der Mitglied der Docker-Gruppe ist.

**Wichtig** Die Basis-Images werden je nach unterschiedlichen Treibern und Plattformen variieren.Die folgenden Beispiele sollen den Prozess zur Erstellung eines Basis-Images veranschaulichen.Sie müssen den Buildprozess an Ihre spezifische Umgebung anpassen.

1. Laden Sie das Bridge-`.rpm`\-Paket von der Seite [Downloads](https://www.tableau.com/de-de/support/releases/bridge) auf der Tableau-Website herunter.
2. (Optional) Sie können die Konfigurationseinstellungen bearbeiten, um die Ausführung des Clients zu ändern.Weitere Informationen finden Sie unter [Ändern der Bridge-Clienteinstellungen](https://help.tableau.com/current/online/de-de/to_sync_change_computer_site.htm).
3. Erstellen Sie ein Arbeitsverzeichnis und verschieben Sie das `.rpm`\-Paket in das Verzeichnis.
    
    `cd ~`
    
    `$ mkdir Docker`
    
    `$ cd Docker`
    
    `$ mv <RPM_location>.rpm .`
4. Erstellen Sie im Arbeitsverzeichnis eine Docker-DateiBeispiel:
    
    `$ touch Dockerfile`
5. Bearbeiten Sie die Docker-Datei und fügen Sie die Befehle hinzu für die Ausführung von `yum update.`
    
    **Red Hat-Beispiel**
    
    Für Red Hat 8:
    
    `FROM registry.access.redhat.com/ubi8/ubi:latest`
    
    `RUN yum -y update`
6. Bearbeiten Sie die Docker-Datei, und geben Sie dann die Befehle ein, um das Bridge-RPM-Paket aus dem Image zu kopieren, zu installieren und zu entfernen.
    
    - **Option 1**: Verwenden Sie `--mount`, zum Beispiel:
        
        FROM registry.access.redhat.com/ubi8/ubi:latest
        RUN --mount=type=bind,source=<your\_bridge\_rpm>.rpm,target=/tmp/bridge.rpm \\
         set -eux; \\
         yum -y update; \\
         ACCEPT\_EULA=y yum install -y /tmp/bridge.rpm; \\
         yum -y clean all; \\
         rm -rf /var/cache/yum
    - **Option 2**: Laden Sie die RPM direkt herunter, zum Beispiel:
        
        FROM registry.access.redhat.com/ubi8/ubi:latest
        RUN set -eux; \\
         yum -y update; \\
         curl -fsSL https://repo.example.com/bridge.rpm -o /tmp/bridge.rpm; \\
         ACCEPT\_EULA=y yum install -y /tmp/bridge.rpm; \\
         rm -f /tmp/bridge.rpm; \\
         yum -y clean all; \\
         rm -rf /var/cache/yum
7. Erstellen Sie mit dem Build-Befehl `docker` ein neues Container-Image.
    
    Beispiel: Der folgende Befehl erstellt ein Image im aktuellen Verzeichnis und kennzeichnet es mit dem Begriff `​"bridge_base"`:
    
    `docker buildx build --platform=linux/amd64 -t bridge_base .`
8. Überprüfen Sie, ob das von Ihnen erstellte Basis-Image in der Image-Liste angezeigt wird:
    
    `docker images | grep bridge`

### Schritt 2: Installieren Sie die Treiber

Der Bridge-Client benötigt Treiber, um die Konnektivität zwischen privaten Netzwerkdaten und Tableau Cloud zu ermöglichen.Für Informationen zu Treibern wechseln Sie zu [Treiber-Download](https://www.tableau.com/de-de/support/drivers), wählen Sie die Datenquelle aus und wählen Sie dann Linux als Betriebssystem aus.

1. Die Installation kann interaktiv erfolgen, nachdem das Basis-Image gestartet wurde. Andernfalls können separate Dockerfiles als Ebene über das Basis-Image geschrieben werden.
    
    **Beispiel**
    
    Nachdem Sie den MySQL-Treiber-RPM in das Verzeichnis kopiert haben, können Sie mithilfe der folgenden Dockerfile ein separates Arbeitsverzeichnis für das Layering von MySQL-Treibern erstellen:
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `COPY mysql-connector-odbc-8.0.26-1.el8.x86_64.rpm`
    
    `RUN yum install -y mysql-connector-odbc-8.0.26-1.el8.x86_64.rpm`
    
    **Hinweis:** Eine Voraussetzung für MySQL- und Amazon Aurora MySQL-Treiber ist die Konfiguration des Gebietsschemas und die Installation von langpacks im Image:  
    Beispiel:  
    `RUN yum install -y glibc-langpack-en`  
    `ENV LANG=en_US.UTF-8 LANGUAGE=en_US:en LC_ALL=en_US.UTF-8`
    
    **Beispiel**
    
    Installieren Sie einen Postgres-JDBC-Treiber.Dies kann auch in einem separaten Dockerfile erfolgen.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `COPY postgresql-42.3.3.jar /opt/tableau/tableau_driver/jdbc/`
    
    **Beispiel**
    
    Installieren Sie den Amazon Redshift-Treiber.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `yum install -y unixODBC`
    
    `yum --nogpgcheck localinstall -y`
    
    `AmazonRedshiftODBC-64-bit-2.1.7.0.x86_64.rpm`
    
    `odbcinst -i -d -f /opt/amazon/redshiftodbcx64/odbcinst.ini`
2. Erstellen Sie ein neues Image:

`docker image build -t bridge_final .`

Das Image `bridge_final` verwendet das zwischengespeicherte Image aus dem vorherigen Schritt und installiert automatisch die Treiber für alle Ihre Bridge-Instanzen.Wenn Sie über ein Image-Repository verfügen, können Sie das Image im Repository veröffentlichen und an alle Computer verteilen, auf denen Sie Bridge ausführen möchten.

### Schritt 3: Installieren von Sprachpaketen und Festlegen des Gebietsschemas in Docker

1. Installieren Sie Sprachpakete in Ihren Docker-Containern:
    
    `RUN yum install -y glibc-langpack-en`
2. Legen Sie das Gebietsschema in Docker fest als `ENV LC_ALL en_US.UTF-8`.Sie können das Gebietsschema auch festlegen, indem Sie Folgendes zur Datei `/etc/profile` hinzufügen:
    
    `export LANG="en_US.utf8"`
    
    `export LANGUAGE="en_US.utf8"`
    
    `export LC_ALL="en_US.utf8"`

**Hinweis**: Wenn Ihr Bridge-Host für dateibasierte Extrakte (Excel, CSV) auf eine Remote-Netzwerkfreigabe zugreifen soll, beachten Sie die Informationen unter [Konfigurieren dateibasierter Extraktaktualisierungen für freigegebene Dateien (optional)](#Configur).

### Schritt 4: Führen Sie den Bridge-Container aus

Nachdem Sie nun ein Basis-Image erstellt haben, können Sie es mithilfe verschiedener Methoden bereitstellen.Die grundlegenden Schritte sind:

1. Erstellen Sie Token.
2. Starten Sie die Instanz des Bridge-Containers.
3. Weisen Sie den Agent einem Pool zu.

#### Erstellen von Token

Bevor Sie mit der Bereitstellung des Containers beginnen, erstellen Sie ein [persönliches Zugriffstoken](https://help.tableau.com/current/online/de-de/security_personal_access_tokens.htm) (PAT) oder ein [Unified Access Token](https://help.tableau.com/current/api/cloud-manager/de-de/docs/unified_access_tokens.html) (UAT).Ein PAT oder UAT ist für die Anmeldung beim Agent erforderlich.

**Aspekte und Anforderungen**:

- Tableau Cloud unterstützt 104 PATs pro Benutzer.Wir empfehlen, pro Client ein PAT oder UAT zu verwenden.
- Die folgenden Token-Namen müssen übereinstimmen: Die `patTokenId` oder `jwTokenFile` (wird beim Ausführen des Befehls `run-bridge.sh` verwendet), der Token-Name in der JSON-Datei und der Token-Name, den Sie beim Generieren des Tokens angeben.
- Wenn Sie einen UAT verwenden, müssen Sie die erforderlichen OAuth-Bereiche angeben: `"tableau:remote_agents:*"`, `"tableau: jobs:read"``"tableau:file_uploads:*"``"tableau:datasources:*"`

#### Instanz starten

Die folgende interaktive Methode veranschaulicht die zum Starten des Workers erforderlichen Schritte.Wenn Sie den Vorgang beenden, wird die Container-Ausführung gestoppt.

- Verwenden Sie den folgenden Befehl, um als `root` zur Shell-Eingabeaufforderung für den Container zu gelangen:
    
    `docker container run -it bridge_final /bin/bash`

Die restlichen Befehle werden im Kontext dieser interaktiven Sitzung des Containers ausgeführt.

1. Fügen Sie das PAT oder UAT zu einer Flatfile im JSON-Format hinzu.Beispiel: `/home/jSmith/Documents/MyTokenFile.txt`
2. Beispiel für eine Token-Syntax:
    
    `{"MyToken" : "uLICC7e8SUS8ZNGe8RIFn4u==:lRihmYHI0XBKle7e8S4uSORXGqAkAl4"}`
3. Ändern Sie die Dateiberechtigungen, um den Zugriff auf den aktuellen Benutzer zu beschränken.Beispiel: `chmod 600 MyTokenFile.txt`
4. Starten Sie eine Instanz des Bridge-Containers, indem Sie den Befehl `run-bridge.sh` ausführen.Der Prozess unterscheidet sich je nach dem verwendeten Tokentyp:
    
    **Beispiel für einen PAT-Befehl**
    
    /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e --patTokenId="Mytoken" --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --patTokenFile="/home/jSmith/Documents/MyTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"
    
    **Beispiel für einen UAT-Befehl**
    
    /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --jwTokenFile="jwTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"
    
    Parameter für run-bridge.sh
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>Globale Parameter</strong></th></tr><tr><td><code>--client</code></td><td>(Erforderlich) Der Name, den Sie dem Worker geben möchten.</td></tr><tr><td><code>--site</code></td><td>(Erforderlich) Site-Name, der im URI angezeigt wird.Schließen Sie den URI-Pfad nicht ein.</td></tr><tr><td><code>--userEmail</code></td><td>(erforderlich) Mit dem Token verknüpfte Benutzer-E-Mail-Adresse.</td></tr><tr><td><code>-e</code></td><td>(Optional) Standardmäßig wird der Bridge-Client-Worker als Hintergrunddienst ausgeführt.Um den Worker im Vordergrund auszuführen, schließen Sie das Argument -e ein.</td></tr><tr><td><code>--poolId</code></td><td>(Optional) Pool-ID, die dem Client zugewiesen ist.Siehe <a href="#UsingPoolID" class="xref">Verwenden einer Pool-ID</a>.</td></tr></tbody></table>
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>PAT: erforderliche Parameter</strong></th></tr><tr><td><code>--patTokenId</code></td><td>Die ID des PAT.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/security_personal_access_tokens.htm">Persönliche Zugriffstoken</a>.</td></tr><tr><td><code>--patTokenFile</code></td><td>Dateiname und Pfad zur PAT-Textdatei.</td></tr></tbody></table>
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>UAT: erforderlicher Parameter</strong></th></tr><tr><td><code>--jwTokenFile</code></td><td>Dateiname und Pfad zur UAT-Textdatei.</td></tr></tbody></table>

**Hinweis**: Wenn Sie ältere Versionen von Bridge für Linux installieren, müssen Sie zum Starten des Workers einen anderen Befehl ausführen.Starten Sie für die Versionen 2024.2 und älter den Worker mit dem Befehl `TabBridgeClientWorker` (anstatt des Befehls `run-bridge.sh`).Alle Befehlsoptionen sind gleich.

**Agent gestartet**

Die folgende Meldung zeigt an, dass der Agent gestartet wurde. `“Service started: ...”`

**Stoppen des Workers**

Verwenden Sie `Control-C`, um den Worker anzuhalten.Anstatt den Worker neu zu starten, können Sie einen neuen Worker für das Container-Image starten.

#### Standardmäßige Poolzuweisung

Wenn Sie mit der Befehlsoption `--poolId` keinen Pool zugewiesen haben, wird der Client dem Standardpool zugewiesen.Wenn Sie den Client mit bestimmten Domänen oder virtuellen Verbindungen verwenden möchten, können Sie ihn über die Benutzeroberfläche einem benannten Pool zuweisen.Folgen Sie dazu in Tableau Cloud dem Menü Startseite > Einstellungen > Bridge.Weitere Informationen finden Sie im Thema über das [Konfigurieren des Bridge-Clientpools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).

#### Verwenden einer Pool-ID

Wenn der Bridge-Worker mit dem Befehl `run-bridge.sh` gestartet wird, ist `poolId` optional.Das Verhalten des Clients hängt jedoch davon ab, ob der Client bei einer Site registriert ist und ob er einem Pool zugewiesen ist.Tableau Bridge kann eine Verbindung immer nur zu einer einzigen Tableau Cloud-Site auf einmal herstellen.Der Client wird bei einer Site registriert, wenn Sie sich abmelden und wieder anmelden.

**Wenn keine Pool-ID angegeben ist**

- Wenn der Bridge-Client registriert wurde, bleibt der Client-Status derselbe:
    - Wenn der Client einem Pool zugewiesen ist, bleibt er dem Pool zugewiesen – unabhängig davon, ob es sich um einen benannten Pool oder den standardmäßigen Pool handelt.
    - Wenn der Client keinem Pool zugewiesen ist, bleibt er auch weiterhin nicht zugewiesen.
- Wenn der Bridge-Client neu ist (d.h., Sie haben sich noch nie bei Tableau Cloud angemeldet), wird der Client dem Standardpool zugewiesen.

**Wenn eine Pool-ID angegeben wird**

- Wenn die Pool-ID angegeben wird und korrekt ist, wird der Bridge-Client dem benannten Pool zugewiesen.
- Wenn die Pool-ID angegeben, aber nicht korrekt ist:
    - Wenn der Bridge-Client nicht registriert ist, wird er dem Standardpool zugewiesen.
    - Wenn der Bridge-Client registriert ist, bleibt der Clientstatus derselbe (also unabhängig vom benannten Pool, Standardpool oder nicht zugewiesen).

#### Suchen der Pool-ID

Um die Pool-ID zu finden, gehen Sie zu Einstellungen > Seite Bridge und klicken Sie auf den Namen des Pools.Beispiel:

![](/tableau/current/de-de/online/de-de/Img/bridge_pool_id.png)

## Aktualisieren des Bridge-für-Linux-Clients

Die Synchronisierung mit der neuesten Version von Bridge stellt sicher, dass Sie die Vorteile der neuesten Funktionen und Korrekturen nutzen können, die in jeder neuen Version des Bridge-Clients enthalten sind.

Sie können kein direktes Upgrade für den Container ausführen.Stattdessen müssen Sie ein neues Container-Image mit den neuesten Bridge-Binärdateien erstellen und dann den Bridge-Client gemeinsam mit der vorherigen Version zum Pool hinzufügen.Nachdem Sie die Funktionalität überprüft haben, entfernen Sie den vorherigen Bridge-Client. Gehen Sie dazu wie folgt vor:

1. Installieren und konfigurieren Sie den neuen Tableau Bridge-Client wie in den obigen Abschnitten beschrieben.
2. Fügen Sie den neuen Bridge-Client zum entsprechenden Pool hinzu.Siehe [Konfigurieren von Pools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).
3. Überwachen Sie den Zustand der Bridge-Aufträge, um die Stabilität zu überprüfen, bevor Sie mit dem nächsten Schritt fortfahren.
4. Entfernen Sie die vorherigen Bridge-Clients aus dem Pool.Öffnen Sie den Pool, identifizieren Sie den zu entfernenden Client-Rechner und klicken Sie auf **Löschen**.
5. Warten Sie, bis der Timeout-Prozess für die Extraktaktualisierung auf dem Bridge-Client abgeschlossen ist.Der Standardwert des Timeouts beträgt 24 Stunden.Weitere Informationen finden Sie unter [dataSourceRefreshSettings](https://help.tableau.com/current/online/de-de/to_sync_change_computer_site.htm#dataSourceRefreshSettings).
6. Nachdem die Dauer des Aktualisierungs-Timeouts abgelaufen ist, können Sie die vorherige Instanz des Bridge-Clients entfernen.

### Konfigurieren dateibasierter Extraktaktualisierungen für freigegebene Dateien (optional)

**Hinweis**: Führen Sie diese Schritte nur aus, wenn Ihr Tableau Bridge on Linux-Container Extrakte aus freigegebenen dateibasierten Datenquellen aktualisieren muss (z. B. Excel- oder CSV-Dateien, die sich auf Netzwerkfreigaben befinden).

Mit dieser Konfiguration werden sowohl veröffentlichte Datenquellen (PDS) als auch eingebettete Datenquellen (EDS) verarbeitet.Während Tableau Cloud UNC-Zuordnungsdateien verwendet, um Netzwerkpfade (`\\fileserver\share\data.xlsx`) für PDS zu übersetzen, sind für EDS-Aktualisierungen in Linux-Containern zusätzliche Verzeichnis-Symlinks erforderlich, um EDS-Aktualisierungen zu verarbeiten, bei denen die Pfade als wörtliche Pfadangaben (`/fileserver/share/data.xlsx`) im Dateisystem des Containers ankommen.

#### Schritt 1: Mounten der Freigabe auf der Host-Maschine

Mounten Sie die Remote-Dateifreigabe unter `/mnt/remotes` (von Tableau empfohlenes übergeordnetes Verzeichnis):

sudo mkdir -p /mnt/remotes/<share-leaf>
sudo mount -t cifs //<fileserver>/<share> /mnt/remotes/<share-leaf> \\
-o <auth-options-appropriate-to-your-file-server>

Speichern Sie diese Bereitstellung dauerhaft in `/etc/fstab`, damit sie nach Systemneustarts automatisch wieder bereitgestellt wird.Bestätigen Sie den Zugriff, indem Sie `ls``/mnt/remotes/<share-leaf>` ausführen.

#### Schritt 2: Erstellen der UNC-Zuordnungsdatei

Erstellen Sie unter `/mnt/remotes/uncmap` eine Zuordnungsdatei mit durch Doppelpunkt getrennten Schrägstrichen.Fügen Sie Einträge sowohl für vollständig qualifizierte als auch für einfache Hostnamen hinzu:

`//<fileserver.example.com>/<share>:/mnt/remotes/<share-leaf>`

`//<fileserver>/<share>:/mnt/remotes/<share-leaf>`

#### Schritt 3: Starten des Bridge-Containers

Führen Sie den Container mithilfe der Mount-Bindung und der Umgebungsvariablen aus:

`docker run -d \`  
`--mount type=bind,source=/mnt/remotes,target=/mnt/remotes \`  
`-e TABLEAU_BRIDGE_UNC_MAP_OVERRIDE=/mnt/remotes/uncmap \`  
`... <your other Bridge flags> ... \`  
`<bridge-image>`

#### Schritt 4: Hinzufügen von Symlinks innerhalb des Containers

Fügen Sie Symlinks hinzu, damit der literale UNC-Pfad korrekt aufgelöst wird.Dies ist für die EDS-Aktualisierung unter Linux erforderlich.Erweitern Sie die Bridge-Dockerfile wie folgt:

FROM <tableau-bridge-image>:<version>

  

\# Make the literal UNC path resolvable at the filesystem level.  
\# Add one symlink per case variant your workbooks embed  
\# (Linux is case-sensitive; Windows-authored workbooks may embed either).  
RUN mkdir -p /<fileserver>/<share-parent> \\  
&& ln -sf /mnt/remotes/<share-leaf> /<fileserver>/<share-parent>/<share-leaf>  
&& ln -sf /mnt/remotes/<share-leaf> /<fileserver>/<share-parent>/<Share-Leaf-CapCase>

**Hinweis**: Wenn das Container-Image nicht neu erstellt werden kann, führen Sie die Befehle `mkdir` und `ln -sf` nach jedem Containerstart über docker exec im laufenden Container aus.4.

#### Schritt 5: Befolgen der erforderlichen Veröffentlichungs-Workflows in Tableau Desktop

Stellen Sie sicher, dass Arbeitsmappen und Datenquellen diese Veröffentlichungsvoraussetzungen erfüllen:

- Verwendung von UNC-Pfaden: Führen Sie Verbindungen und Veröffentlichungen immer über einen UNC-Pfad aus (z. B. `\\<fileserver>\<share>\<file>.xlsx`).Verwenden Sie keine zugeordneten Laufwerksbuchstaben (`Z:\`) oder lokalen Pfade (`C:\`).
- Deaktivieren externer Dateien: Deaktivieren Sie vor dem Veröffentlichen das Kontrollkästchen „Include External Files“ (Externe Dateien einbeziehen) in Tableau Desktop.
- Einem konfigurierten Pool zuweisen: Weisen Sie Ihren Bridge-Client einem konfigurierten Client-Pool zu.Der Standardpool unterstützt keine Aktualisierungen eingebetteter Datenquellen.Ordnen Sie den Pool der Domäne Ihrer Dateifreigabe zu.

#### Fehlerbehebung bei dateibasierten Aktualisierungen

Verwenden Sie die folgende Tabelle, um Probleme mit dateibasierten Aktualisierungen zu beheben:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 286px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Symptom</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Wahrscheinliche Ursache</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Empfohlene Überprüfung</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PDS ist erfolgreich, aber EDS schlägt bei 0 ms mit NOT_FOUND fehl</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ein literaler UNC-Pfad kann im Container-Dateisystem nicht aufgelöst werden.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Überprüfen Sie die Symlink-Erstellung innerhalb des Containers (siehe <a href="#Step" class="xref">Schritt 4: Hinzufügen von Symlinks innerhalb des Containers</a>).</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EDS schlägt fehl, und der Bridge-Client befindet sich im Standardpool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Der Standardpool unterstützt EDS nicht</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Verschieben Sie den Client in einen konfigurierten Pool.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Sowohl PDS als auch EDS schlagen fehl</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Host-Mount beschädigt oder Dateien für den Mount-Benutzer nicht lesbar</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Führen Sie am Host<code> ls /mnt/remotes/&lt;share-leaf&gt;</code> aus.</p></td></tr></tbody></table>

## Problembehebung

### Installieren älterer Versionen

Wenn Sie ältere Versionen von Bridge für Linux installieren, müssen Sie zum Starten des Workers einen anderen Befehl ausführen.Starten Sie für die Versionen 2024.2 und älter den Worker mit dem Befehl `TabBridgeClientWorker` (anstatt des Befehls `run-bridge.sh`).

Alle Befehlsoptionen sind dieselben wie oben in [Schritt 4: Führen Sie den Bridge-Container aus](#runBridgeContainer) dokumentiert.

Beispiel: 

/opt/tableau/tableau\_bridge/bin/TabBridgeClientWorker -e --patTokenId="Mytoken" --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --patTokenFile="/home/jSmith/Documents/MyTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"

### Fehler beim Starten des Workers

In einigen Fällen wird nach dem Ausführen des `run-bridge.sh` Befehl:

`Missing log in parameters. Aborting the attempt to start service worker.`

In den meisten Fällen reicht eine erneute Ausführung des Befehls mit den ursprünglichen Optionen und der `-e` Option behebt das Problem.Der `-e` Option führt den Bridge Worker-Dienst im Vordergrund aus.

Wenn Sie den Bridge-Client im Hintergrundmodus ausführen und ein Startfehler angezeigt wird, stellen Sie sicher, dass alle Eingabeparameter Pfade zu allen erforderlichen Dateien enthalten.Beispielsweise wird im Hintergrundmodus kein Benutzerkontext bereitgestellt, um einen Pfad zur Tokendatei zu ermitteln.

### Arbeiten mit Protokolldateien

Protokolldateien werden im Konto `My_Tableau_Bridge_Repository/Logs` des Benutzers gespeichert.Führen Sie folgenden Befehl aus, um Protokolldateien in einem `tmp` \-Ordner zu speichern:

docker container run --volume /tmp/bridge\_logs:/root/Documents/My\_Tableau\_Bridge\_Repository/Logs -it bridge\_final /bin/bash

In diesem Beispiel wird der Speicherort durch /tmp/bridge\_logs angegeben.Durch Verwendung des Docker-Befehls wird das Speichern der Protokolldateien vereinfacht und Sie brauchen die Bridge-Protokolldateien nicht mehr manuell vom Container in Ihr lokales Dateisystem kopieren.

### Fehler beim MySQL-Treiber

Wenn für `LC_MESSAGES` keine `UTF-8`\-Gebietsschemata festgelegt sind, können Lese- und Anzeigeproblemen auftreten.Sie können die Datei `/etc/profile` bearbeiten oder den Worker mit dem folgenden Befehl neu starten:

LC\_ALL=en\_US.UTF-8 /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e

### Bridge-Client wird aufgrund des Ablaufs der Gültigkeit des persönlichen Zugriffstokens unerwartet beendet

Wenn die Gültigkeit eines persönlichen Zugriffstokens (PAT) abläuft, wird die Verbindung des Bridge-Clients zu Tableau Cloud getrennt, was dazu führen kann, dass der Container heruntergefahren wird.Sie können im Bridge-Client prüfen, ob Ihr persönliches Zugriffstoken abgelaufen ist, indem Sie den Startbefehl im Vordergrund ausführen.Wenn das persönliche Zugriffstoken abgelaufen ist, wird der folgende Fehler angezeigt:

`The client credentials are invalid. To complete the request, reset the credentials, and sign in to the Tableau Bridge client.`

Wenn Sie der ursprüngliche Besitzer des persönlichen Zugriffstokens sind, können Sie die Gültigkeit des persönlichen Zugriffstokens auch prüfen, indem Sie in Tableau Cloud Manage Account Settings (Kontoeinstellungen verwalten) aufrufen.Um das Problem zu beheben, generieren Sie ein neues persönliches Zugriffstoken und folgen Sie der Anleitung im oben beschriebenen Schritt [Schritt 4: Führen Sie den Bridge-Container aus](#runBridgeContainer).

### Timeout-Fehler bei eingebetteten Extrakten und eingebetteten Direktverbindungen

Die Version 24.3 von Bridge unter Linux bietet erhebliche Leistungsverbesserungen für eingebettete Extrakte und eingebettete Direktverbindungen.Wenn bei früheren Versionen Timeout-Fehler auftreten, empfehlen wir Ihnen ein Upgrade auf die Bridge unter Linux-Version 24.3 oder höher.Wenn das Problem dadurch nicht behoben wird, veröffentlichen Sie die Datenquelle getrennt von der Arbeitsmappe.