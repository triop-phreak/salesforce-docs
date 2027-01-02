---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ef97ef1c0211ce254f67ed05900e2c2149270f0aeb4c9c95313f996fd730731
title: Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation auf der Google Cloud-Plattform
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 360bfcade7058300891a6bd2c29ab2815e1c2ef65f0d41a20ef080a8b1e9bf7f
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation auf der Google Cloud-Plattform

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server auf einem virtuellen Computer (VM) für die Google Compute Engine (GCE) installieren und ausführen. Führen Sie die folgenden Aufgaben aus, um Tableau Server auf einem VM für die Google Compute Engine zu installieren und zu konfigurieren.

## Schritt 1: Einrichten eines VM für die Google Compute Engine

Erstellen Sie einen virtuellen Computer (VM) für die Google Compute Engine, auf dem Sie Tableau Server installieren werden.

1. Melden Sie sich bei der [Google Cloud-Plattformkonsole](https://console.cloud.google.com/) an (https://console.cloud.google.com/).
2. Erstellen Sie ein neues Projekt, und richten Sie die Abrechnung ein, sofern Sie dies noch nicht getan haben. Weitere Informationen finden Sie unter [Erstellen und Verwalten von Projekten](https://cloud.google.com/resource-manager/docs/creating-managing-projects) auf der Google-Website.
3. Klicken Sie im Dashboard der Google Cloud-Plattform im Navigationsbereich unter **Berechnen** auf **Compute Engine**.
4. Klicken Sie im Dialogfeld **VM-Instanzen für Compute Engine** auf **Erstellen**.
5. Geben Sie auf der Seite **Instanz erstellen** die folgenden Instanzeigenschaften an:
    
    1. **Name:** Geben Sie einen Namen für Ihren virtuellen Computer (VM) ein.
    2. **Zone:** Um die Latenz zu reduzieren, wählen Sie die Zone aus, die sich am nächsten zur Datenquelle und zu den Benutzern befindet.
    3. **Computertyp:** Wählen Sie einen VM aus, der die [Systemanforderungen](https://help.tableau.com/current/server/de-de/ts_gcp_virtual_machine_selection.htm) für Tableau Server erfüllt. Wählen Sie beispielsweise den Computertyp **n1-standard-16** aus, klicken Sie auf **Anpassen**, und erhöhen Sie dann den Arbeitsspeicher auf **64 GB**.
    4. **Container:** Wenn diese Option ausgewählt ist, deaktivieren Sie das Kontrollkästchen **Containerimage für diese VM-Instanz bereitstellen** (Standardeinstellung).
    5. **Startdatenträger:** Klicken Sie auf **Ändern**, und wählen Sie dann **Windows Server 2016 Datacenter** mit einem permanenten Datenträger mit 128 GB SSD aus, und klicken Sie anschließend auf **Auswählen**.
    6. **Identität und API-Zugriff:** Verwenden Sie die Standardeinstellung.
    7. **Firewall:** Wählen Sie **HTTP-Datenverkehr zulassen** und **HTTPS-Datenverkehr zulassen** aus.
6. Wenn Sie mit den Einstellungen fertig sind, überprüfen Sie die ausgewählten Einstellungen, und klicken Sie dann auf **Erstellen**.

## Schritt 2: Herstellen einer Verbindung zum VM für die Google Compute Engine

Nachdem Sie den virtuellen Computer (VM) für die Google Compute Engine (GCE) erstellt haben, müssen Sie eine Verbindung zu ihm herstellen und ihn für die Installation von Tableau Server vorbereiten.

1. Klicken Sie in der Konsole **Compute Engine** auf **VM-Instanzen**.
2. Wählen Sie in der Liste der VM-Instanzen Ihre Instanz aus.
3. Klicken Sie in der Spalte **Verbinden** auf das Popup-Menü **RDP**, und klicken Sie auf **Windows-Kennwort festlegen**.
4. Geben Sie im Dialogfeld **Neues Windows-Kennwort festlegen** im Feld **Benutzername** einen Benutzernamen an (oder behalten Sie die Standardeinstellung bei). Speichern Sie den Benutzernamen an einem sicheren Ort.
5. Klicken Sie auf **Festlegen**, um ein Kennwort zu generieren. Es kann einige Sekunden dauern, bis das Dialogfeld **Neues Windows-Kennwort** angezeigt wird. Speichern Sie das Kennwort an einem sicheren Ort.
    
    **Wichtig:** Dies ist die einzige Gelegenheit, das Kennwort zu kopieren.
6. Klicken Sie auf der Seite **VM-Instanzen** in der Spalte **Verbinden** auf das Popup-Menü **RDP**, und wählen Sie dann **RDP-Datei herunterladen** aus. Speichern Sie die RDP-Datei auf Ihrem Computer.
7. Stellen Sie mithilfe der von Ihnen gespeicherten RDP-Datei eine Verbindung zu Ihrem virtuellen Computer her. Geben Sie den Benutzernamen und das Kennwort an, die Sie zuvor für den virtuellen Computer für die Google Computer Engine generiert haben. (Wenn Sie bereits bei einem Windows-Netzwerk angemeldet sind, z. B. bei dem Netzwerk Ihrer Organisation), wählen Sie **Anderer Benutzer** aus, und geben Sie Ihre Anmeldeinformationen in diese Felder ein.)
    
    Es werden eine oder mehrere Meldungen mit dem Hinweis angezeigt, dass die Remoteverbindung nicht identifiziert werden kann. Dies ist normal.
    
    **Hinweis:** Die RDP-Datei verweist mithilfe einer externen IP-Adresse auf die Instanz. Standardmäßig handelt es sich dabei um eine kurzlebige IP-Adresse, die beim Anhalten oder Neustarten des Servers erneuert werden kann. In diesem Fall benötigen Sie eine neue Kopie der RDP-Datei. Für die längerfristige Verwendung bietet GCP statische IP-Adressen an, für die zusätzliche Kosten anfallen.
    
    Sie werden über Remote Desktop bei dem virtuellen Computer für die Google Compute Engine angemeldet.

Weitere Informationen zum Herstellen einer Verbindung zu virtuellen Computern für die Google Compute Engine VMs finden Sie unter [Herstellen einer Verbindung zu Instanzen](https://cloud.google.com/compute/docs/instances/connecting-to-instance) auf der Google-Website.

## Schritt 3: Installieren von Tableau Server auf dem VM für die Google Compute Engine

Das Installieren von Tableau Server auf einem virtuellen Computer (VM) für die Google Compute Engine (GCE) ähnelt der Installation auf einem beliebigen anderen Server.

**Hinweise:**

- Sie können die lokale Authentifizierung oder die Active Directory (AD)-Authentifizierung nur während der Erstinstallation auswählen. AD ist nur für Konfigurationen mit mehreren Worker-Knoten erforderlich. Weitere Informationen finden Sie unter [Einrichten von Active Directory auf der Google Compute Engine](https://cloud.google.com/compute/docs/tutorials/setup-active-directory) auf der Google-Website.
- Der Benutzer für "Als Benutzer ausführen" muss ein lokaler Benutzer der Serverinstanz sein.

1. Kopieren Sie das Tableau Server-Installationsprogramm auf den virtuellen Computer, indem Sie einen der folgenden Schritte ausführen:
    
    - **Laden Sie das Installationsprogramm direkt herunter**. Während Sie an dem virtuellen Computer angemeldet sind, öffnen Sie einen Browser, navigieren Sie zur [Tableau Server-Downloadseite](http://www.tableau.com/de-de/products/server/download) und laden Sie die für Ihr Betriebssystem geeignete Version von Tableau Server herunter.
        
        **Hinweis:** Laut der erweiterten Standard-Sicherheitskonfiguration von Windows Server ist Internet Explorer für die Internetzone immer auf "Hoch" festgelegt. Diese Einstellung kann für die jeweilige Zone nicht geändert werden. Demzufolge müssen Sie beim Navigieren zu öffentlichen Sites mit Internet Explorer diese Sites der Liste der vertrauenswürdigen Sites hinzufügen.
    - **Kopieren Sie das Installationsprogramm auf den virtuellen Computer**. Wenn auf Ihrem Computer bereits eine Kopie des Tableau Server\-Installationsprogramms vorhanden ist, kopieren Sie es auf den virtuellen Computer. Erstellen Sie auf dem virtuellen Computer einen Ordner für das Installationsprogramm. Laden Sie die Tableau Server\-Installationsprogrammdatei (z. B. tableau-server-2020-2-3.x86\_64.rpm) von Ihrem Computer auf den virtuellen Computer hoch. Weitere Informationen zum Kopieren von Dateien auf einen virtuellen Computer für die Google Compute Engine finden Sie unter [Übertragen von Dateien an Instanzen](https://cloud.google.com/compute/docs/instances/transfer-files) auf der Google-Website.
2. Führen Sie das Tableau Server\-Installationsprogramm auf dem virtuellen Computer aus, um den Server-Installationsprozess zu starten. Der Installationsprozess funktioniert genau so wie auf jedem anderen Server. Weitere Informationen finden Sie unter [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server/de-de/install_config_top.htm).

## Schritt 4: Zugreifen auf Tableau Server über einen Remote-Browser

Stellen Sie sicher, dass nur autorisierte Benutzer auf den virtuellen Computer (VM) für die Google Compute-Plattform zugreifen können, auf dem Sie Tableau Server installiert haben.

1. Klicken Sie in der Konsole der Google Compute-Plattform unter **Berechnen** auf **Compute Engine**, und klicken Sie dann auf **VM-Instanzen**. Suchen Sie die externe IP-Adresse des virtuellen Computers.
2. Öffnen Sie auf einem anderen Computer (nicht auf dem virtuellen Computer) einen Browser.
3. Geben Sie im Browser die externe IP-Adresse der Tableau Server\-Installation auf dem virtuellen Computer ein. Beispiel: `http://13.64.47.61`.
    
    **Hinweis:** Bei der externen IP-Adresse handelt es sich um eine kurzlebige Adresse. Sie wird freigegeben, wenn Sie die Instanz anhalten. Bei einem Neustart wird eine neue externe IP zugewiesen. Wenn Sie Ihre Instanz anhalten, müssen Sie möglicherweise die neue externe IP-Adresse abrufen, um mithilfe Ihres Browsers auf den Server zuzugreifen. GCP stellt permanente statische IP-Adressen bereit. Zu diesem Zeitpunkt wird die URL korrekt aufgelöst, und Sie gelangen zur Anmeldeseite für Ihre Tableau Server-Instanz.
4. Melden Sie sich mithilfe der Anmeldeinformationen für den Administratorbenutzer an, den Sie am Ende des Installationsvorgangs erstellt haben. Nach der Anmeldung sehen Sie die Tableau Server-Seite "Inhalt".

Weitere Informationen zum Steuern des Zugriffs auf Ihrem Tableau Server finden Sie in dem Beitrag zum Konfigurieren eines [Identitätsspeichers](https://help.tableau.com/current/server-linux/de-de/plan_identity_store.htm).

## Schritt 5: Veröffentlichen von Daten in Tableau Server auf dem VM für die Google Compute Engine

Nachdem Sie Tableau Server auf einem virtuellen Computer (VM) für die Google Compute Engine (GCE) eingerichtet haben, können autorisierte Benutzer in Ihrer Organisation Arbeitsmappen und Datenquellen auf dem Server veröffentlichen. Der Prozess ist identisch mit dem der lokalen Installation von Tableau Server. Die Ausnahme dabei ist, dass sich Benutzer bei dem Server anmelden müssen, der auf dem virtuellen Computer ausgeführt wird.

Bevor Sie Veröffentlichungen durch Benutzer zulassen, stellen Sie sicher, dass die einzelnen Benutzer in Tableau Server mit der Site-spezifischen Rolle des Herausgebers erstellt wurden und dass sie über Herausgeber-Berechtigungen verfügen. Weitere Informationen finden Sie unter [Hinzufügen von Benutzern zu Tableau Server](https://help.tableau.com/current/server/de-de/users_add.htm).

Zum Veröffentlichen von Arbeitsmappen und Datenquellen in Tableau Server müssen sich die Benutzer mithilfe der IP-Adresse für den Cloud-Server und der ihnen zugewiesenen Anmeldeinformationen bei dem Server anmelden. Weitere Informationen dazu finden Sie unter [Veröffentlichen von Arbeitsmappen auf einem Tableau Server](https://help.tableau.com/current/pro/desktop/de-de/help.htm).

## Schritt 6: Verwalten von Tableau Server-Lizenzen

Wenn Sie Ihren virtuellen Computer (VM) für die Google Compute Engine mithilfe der Google Cloud-Plattformkonsole oder auf dem virtuellen Computer selbst herunterfahren, ist keine Verwaltung Ihrer Tableau Server-Lizenz erforderlich. Beim [Anhalten eines virtuellen Computers für die Google Compute Engine](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) mit permanentem SSD-Datenträger über die GCP Compute Engine-Konsole fallen für den virtuellen Computer [keine Gebühren](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) an. Für die mit dem virtuellen Computer verbundenen Ressourcen werden jedoch weiterhin Gebühren fällig.

Durch das Löschen eines virtuellen Computers werden alle Ressourcenzuweisungen aufgehoben, einschließlich des externen Speichers. Sie können Ihren virtuellen Computer löschen, wenn Sie ihn nicht mehr benötigen. Deaktivieren Sie stets Ihre Tableau Server\-Lizenz, bevor Sie Ihren virtuellen Computer herunterfahren und löschen.

Führen Sie die folgenden Schritte aus, bevor Sie Ihren virtuellen Computer löschen:

1. Melden Sie sich bei Ihrem virtuellen Computer an.
2. Erstellen Sie eine Sicherung von Tableau Server, und kopieren Sie anschließend die `.tsbak`\-Datei in ein anderes Verzeichnis (z. B. [Google Cloud-Speicher](https://cloud.google.com/compute/docs/instances/transfer-files)), das auch dann zugänglich ist, wenn der virtuelle Computer nicht mehr verfügbar ist. Weitere Informationen dazu finden Sie unter [Durchführen einer vollständigen Sicherung und Wiederherstellen von Tableau Server](https://help.tableau.com/current/server/de-de/backup_restore.htm).
3. Verwenden Sie den Befehl [tsm licenses deactivate](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMDeactivate), um Ihren Tableau Server\-Lizenzschlüssel zu deaktivieren. Sie können Ihren virtuellen Computer nun herunterfahren und löschen.