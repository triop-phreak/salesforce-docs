---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1713b2cb08bacb26a605e6717d2f80278dd890e779f72a02655d70ea786c129a
title: Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation auf der Google Cloud-Plattform
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d83ce946a632dd0831ae012d96722528d178eb918393c6c94a9e777783eb72c1
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Selbstständige Bereitstellung einer einzelnen Tableau Server-Installation auf der Google Cloud-Plattform

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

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
    3. **Computertyp:** Wählen Sie einen VM aus, der die [Systemanforderungen](https://help.tableau.com/current/server-linux/de-de/ts_gcp_virtual_machine_selection.htm) für Tableau Server erfüllt. Wählen Sie beispielsweise den Computertyp **n1-standard-16** aus, klicken Sie auf **Anpassen**, und erhöhen Sie dann den Arbeitsspeicher auf **64 GB**.
    4. **Container:** Wenn diese Option ausgewählt ist, deaktivieren Sie das Kontrollkästchen **Containerimage für diese VM-Instanz bereitstellen** (Standardeinstellung).
    5. **Startdatenträger:** Klicken Sie auf **Ändern**, und wählen Sie dann eine der unterstützten Linux-Verteilungen (z. B. **Ubuntu 16.04 LTS**) mit einem permanenten Datenträger mit 128 GB SSD aus, und klicken Sie anschließend auf **Auswählen**.
    6. **Identität und API-Zugriff:** Verwenden Sie die Standardeinstellung.
    7. **Firewall:** Wählen Sie **HTTP-Datenverkehr zulassen** und **HTTPS-Datenverkehr zulassen** aus.
6. Wenn Sie mit den Einstellungen fertig sind, überprüfen Sie die ausgewählten Einstellungen, und klicken Sie dann auf **Erstellen**.

## Schritt 2: Herstellen einer Verbindung zum VM für die Google Compute Engine

Nachdem Sie den virtuellen Computer (VM) für die Google Compute Engine (GCE) erstellt haben, müssen Sie eine Verbindung zu ihm herstellen und ihn für die Installation von Tableau Server vorbereiten.

1. Klicken Sie in der Konsole **Compute Engine** auf **VM-Instanzen**.
2. Wählen Sie in der Liste der VM-Instanzen Ihre Instanz aus.
3. Klicken Sie in der Spalte **Verbinden** auf das Popup-Menü **SSH**, und klicken Sie dann auf **In Browserfenster öffnen**.

Weitere Informationen zum Herstellen einer Verbindung zu virtuellen Computern für die Google Compute Engine VMs finden Sie unter [Herstellen einer Verbindung zu Instanzen](https://cloud.google.com/compute/docs/instances/connecting-to-instance) auf der Google-Website.

## Schritt 3: Installieren von Tableau Server auf dem VM für die Google Compute Engine

Das Installieren von Tableau Server auf einem virtuellen Computer (VM) für die Google Compute Engine (GCE) ähnelt der Installation auf einem beliebigen anderen Server.

1. Kopieren Sie das Tableau Server-Installationsprogramm auf den virtuellen Computer, indem Sie einen der folgenden Schritte ausführen:
    
    - **Laden Sie das Installationsprogramm direkt herunter**. Während Sie bei dem virtuellen Computer angemeldet sind, öffnen Sie einen Browser, navigieren Sie zur [Tableau Server-Downloadseite](http://www.tableau.com/de-de/products/server/download/linux), und laden Sie die 64-Bit-Version von Tableau Server herunter.
    - **Kopieren Sie das Installationsprogramm auf den virtuellen Computer**. Wenn auf Ihrem Computer bereits eine Kopie des Tableau Server\-Installationsprogramms vorhanden ist, kopieren Sie es auf den virtuellen Computer. Erstellen Sie auf dem virtuellen Computer einen Ordner für das Installationsprogramm. Laden Sie die Tableau Server\-Installationsprogrammdatei (z. B. tableau-server-2020-2-3.x86\_64.rpm) von Ihrem Computer auf den virtuellen Computer hoch. Weitere Informationen zum Kopieren von Dateien auf einen virtuellen Computer für die Google Compute Engine finden Sie unter [Übertragen von Dateien an Instanzen](https://cloud.google.com/compute/docs/instances/transfer-files) auf der Google-Website.
2. Führen Sie das Tableau Server\-Installationsprogramm auf dem virtuellen Computer aus, um den Server-Installationsprozess zu starten. Der Installationsprozess funktioniert genau so wie auf jedem anderen Server. Weitere Informationen finden Sie unter [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/install_config_top.htm).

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

Bevor Sie Veröffentlichungen durch Benutzer zulassen, stellen Sie sicher, dass die einzelnen Benutzer in Tableau Server mit der Site-spezifischen Rolle des Herausgebers erstellt wurden und dass sie über Herausgeber-Berechtigungen verfügen. Weitere Informationen finden Sie unter [Hinzufügen von Benutzern zu Tableau Server](https://help.tableau.com/current/server-linux/de-de/users_add.htm).

Zum Veröffentlichen von Arbeitsmappen und Datenquellen in Tableau Server müssen sich die Benutzer mithilfe der IP-Adresse für den Cloud-Server und der ihnen zugewiesenen Anmeldeinformationen bei dem Server anmelden. Weitere Informationen dazu finden Sie unter [Veröffentlichen von Arbeitsmappen auf einem Tableau Server](https://help.tableau.com/current/pro/desktop/de-de/help.htm).

## Schritt 6: Verwalten von Tableau Server-Lizenzen

Wenn Sie Ihren virtuellen Computer (VM) für die Google Compute Engine mithilfe der Google Cloud-Plattformkonsole oder auf dem virtuellen Computer selbst herunterfahren, ist keine Verwaltung Ihrer Tableau Server-Lizenz erforderlich. Beim [Anhalten eines virtuellen Computers für die Google Compute Engine](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) mit permanentem SSD-Datenträger über die GCP Compute Engine-Konsole fallen für den virtuellen Computer [keine Gebühren](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) an. Für die mit dem virtuellen Computer verbundenen Ressourcen werden jedoch weiterhin Gebühren fällig.

Durch das Löschen eines virtuellen Computers werden alle Ressourcenzuweisungen aufgehoben, einschließlich des externen Speichers. Sie können Ihren virtuellen Computer löschen, wenn Sie ihn nicht mehr benötigen. Deaktivieren Sie stets Ihre Tableau Server\-Lizenz, bevor Sie Ihren virtuellen Computer herunterfahren und löschen.

Führen Sie die folgenden Schritte aus, bevor Sie Ihren virtuellen Computer löschen:

1. Melden Sie sich bei Ihrem virtuellen Computer an.
2. Erstellen Sie eine Sicherung von Tableau Server, und kopieren Sie anschließend die `.tsbak`\-Datei in ein anderes Verzeichnis (z. B. [Google Cloud-Speicher](https://cloud.google.com/compute/docs/instances/transfer-files)), das auch dann zugänglich ist, wenn der virtuelle Computer nicht mehr verfügbar ist. Weitere Informationen dazu finden Sie unter [Durchführen einer vollständigen Sicherung und Wiederherstellen von Tableau Server](https://help.tableau.com/current/server-linux/de-de/backup_restore.htm).
3. Verwenden Sie den Befehl [tsm licenses deactivate](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMDeactivate), um Ihren Tableau Server\-Lizenzschlüssel zu deaktivieren. Sie können Ihren virtuellen Computer nun herunterfahren und löschen.