---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c974c90db9ecdccf67226d6f016b128dd9584c88e3c281b82f03edbe6acde933
title: Selbstständige Bereitstellung eines einzelnen Tableau Server in Alibaba Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcbd347a7b6797420007265d093e52d28bd53bf96c46aee0e5f95f19eddbac35
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Selbstständige Bereitstellung eines einzelnen Tableau Server in Alibaba Cloud

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server auf einer Alibaba Cloud Elastic Compute Service (ECS)-Instanz installieren und ausführen. Führen Sie die folgenden Aufgaben aus, um Tableau Server auf einer ECS-Instanz zu installieren und zu konfigurieren.

## Schritt 1: Richten Sie eine VPC ein

Erstellen Sie eine Virtual Private Cloud (VPC), in der Sie Ihre ECS-Instanz starten und Tableau Server installieren. Sie erstellen auch einen virtuellen Switch (VSwitch), der die Kommunikation zwischen Ihren ECS-Instanzen erleichtert.

1. Melden Sie sich bei der [Alibaba Cloud Console](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm) an.
2. Klicken Sie im Alibaba Cloud-Dashboard unter **Networking** auf **Virtual Private Cloud**.
3. Wählen Sie aus der Dropdown-Liste Region die Region aus, in der Sie Ressourcen erstellen möchten.
4. Klicken Sie in der **VPC-Konsole** auf **VPC erstellen**.
5. Geben Sie auf der Seite **VPC erstellen** Folgendes an:
    
    1. **Name:** Geben Sie einen Namen (max. 128 Zeichen) für Ihre VPC ein.
    2. **IPv4 CIDR Block:** Wählen Sie einen privaten IPv4-CIDR-Bereich.
        
        **Anmerkung:** Der IPv4-CIDR-Block kann nach der Erstellung der VPC nicht mehr geändert werden.
    3. **Beschreibung:** Geben Sie eine Beschreibung (bis zu 256 Zeichen) ein, um Ihre VPC zu beschreiben.
6. Geben Sie unter VSwitch Folgendes an:
    
    1. **Name:** Geben Sie einen Namen (max. 128 Zeichen) für den virtuellen Switch (VSwitch) ein.
    2. **Zone:** Wählen Sie eine Verfügbarkeitszone aus.
    3. **IPv4 CIDR Block** Wählen Sie einen privaten IPV4-CIDR-Bereich.
    4. **Beschreibung:** Geben Sie eine Beschreibung (max. 256 Zeichen) zur Beschreibung Ihres VSwitch ein.
7. Wenn Sie fertig sind, überprüfen Sie Ihre Auswahlen, und klicken Sie dann auf **OK**.

## Schritt 2: Erstellen Sie eine Sicherheitsgruppe

Erstellen Sie eine Sicherheitsgruppe für die Verwendung mit Ihrer ECS-Instanz. Die Sicherheitsgruppe ist eine virtuelle Firewall, die den Zugriff aus dem Internet auf Ihre ECS-Instanz erlaubt oder verweigert.

1. Klicken Sie auf dem Alibaba Cloud Dashboard unter **Produkte & Services**auf **Elastic Compute Service**.
2. Klicken Sie auf der Seite **Elastic Compute Service** unter Netzwerk & Sicherheitauf **Sicherheitsgruppen**.
3. Klicken Sie auf der Seite Sicherheitsgruppen auf Sicherheitsgruppe erstellen.
4. Geben Sie auf der Seite **Sicherheitsgruppe erstellen** Folgendes an:
    
    1. **Vorlage:** Wählen Sie Web Server Windows.
    2. **Name der Sicherheitsgruppe** Geben Sie einen Namen (max. 128 Zeichen) für Ihre Sicherheitsgruppe ein.
    3. **Beschreibung:** Geben Sie eine Beschreibung (max. 256 Zeichen) zur Beschreibung Ihrer Sicherheitsgruppe ein.
    4. **Netzwerktyp:** Wählen Sie VPC aus.
    5. **VPC:** Wählen Sie die VPC, die Sie zuvor erstellt haben.
    6. **Tag:** Geben Sie ein Schlüssel/Wert-Paar ein, um die Sicherheitsgruppe zu kennzeichnen und später einfacher suchen/filtern zu können.
5. Klicken Sie auf **OK**, und klicken Sie dann im Dialogfeld Notizen auf Regeln jetzt erstellen.
6. Klicken Sie für jeden der auf der Registerkarte Ingress aufgeführten Ports auf Ändern, und ändern Sie dann im Feld Berechtigungsobjekte den IP-Adressbereich so, dass er Ihrem Netzwerk entspricht, damit nur der Verkehr von Ihrem Netzwerk mit Ihrer ECS-Instanz verbunden werden kann.

## Schritt 3: Richten Sie eine ECS-Instanz ein

Erstellen Sie eine ECS-Instanz, in der Sie installieren Tableau Server werden.

1. Klicken Sie auf dem Alibaba Cloud Dashboard unter **Produkte & Services**auf **Elastic Compute Service**.
2. Klicken Sie auf der Seite **Elastic Compute Service** auf **Instanzen**.
3. Klicken Sie auf der Seite **Instanzen** auf Instanz erstellen.
4. Klicken Sie auf der Seite Elastic Compute Service (ECS) auf Benutzerdefiniert.
5. Klicken Sie in der Abrechnungsmethodeauf Abonnement.
6. Wählen Sie unter Regiondie Region und die Verfügbarkeitszone aus, in der Sie Ihre VPC erstellt haben.
7. Wählen Sie unter Instanztyp die Option Aktuelle Generation, wählen Sie dann X86-Architektur aus, und wählen Sie zum Schluss in der Instanz-Liste die Option ecs.g5.4xlarge.
    
    **Anmerkung:** Einige Instanztypen sind möglicherweise nicht in allen Regionen verfügbar.
8. Wählen Sie unter Bild Öffentliches Bild und dann in der Liste der Betriebssysteme Windows Server und eine der unterstützten Versionen, z.B. 2012 R2 Data Center Edition 64bit English Edition aus.
9. Wählen Sie im Speicherunter Systemdatenträgerdie Option SSD-Cloud-Diskaus und stellen Sie dann die Größe auf 50 GB ein.
10. Klicken Sie unter Datendiskette auf Diskette hinzufügen, wählen Sie SSD Cloud Disk und stellen Sie die Größe auf 100 GiB ein.
11. Wählen Sie unter Dauer die Zeitspanne, für die Sie die Instanz mieten möchten, und klicken Sie dann auf Weiter: Networking.
12. Wählen Sie im Netzwerk die VPC und den VSwitch aus, die Sie zuvor erstellt haben.
13. Wählen Sie unter Sicherheitsgruppedie Sicherheitsgruppe aus, die Sie zuvor erstellt haben.
14. Klicken Sie auf Weiter: Systemkonfigurationen und geben Sie das Administratorpasswort und den Instanznamen an.
15. Klicken Sie auf Weiter: Gruppieren, geben Sie beliebige Tags oder Bereitstellungs-Sets an, und klicken Sie dann auf Weiter: Vorschau.
16. Überprüfen Sie Ihre Auswahl, lesen Sie die Allgemeinen Geschäftsbedingungen, und klicken Sie dann auf **Bestellung anlegen**.

## Schritt 4: Stellen Sie eine Verbindung zu Ihrer ECS-Instanz her

Nachdem Sie Ihre ECS-Instanz erstellt haben, müssen Sie eine Verbindung herstellen und sie für die Installation von Tableau Server vorbereiten. Weitere Informationen zum Verbinden mit einer ECS-Instanz, siehe [Verbinden mit Instanzen](https://www.alibabacloud.com/help/doc-detail/71529.htm) auf der Alibaba-Website.

1. Klicken Sie auf dem Alibaba Cloud Dashboard unter **Produkte & Services**auf **Elastic Compute Service**.
2. Klicken Sie auf der Seite **Elastic Compute Service** auf **Instanzen**.
3. Wählen Sie in der Liste der Instanzen Ihre Instanz aus, und klicken Sie dann auf **Verbinden**.
4. Wenn Sie dazu aufgefordert werden, geben Sie Ihr VNC-Kennwort ein
5. Geben Sie den Microsoft Windows-Anmeldenamen und das Kennwort ein und drücken Sie die Eingabetaste.

## Schritt 5: Installieren Sie Tableau Server auf Ihrer ECS-Instanz

Die Installation Tableau Server auf einer ECS-Instanz funktioniert ähnlich wie die Installation auf jedem anderen Server.

1. Kopieren Sie das Tableau Server-Installationsprogramm auf den virtuellen Computer, indem Sie einen der folgenden Schritte ausführen:
    
    - **Laden Sie das Installationsprogramm direkt herunter**. Während Sie bei dem virtuellen Computer angemeldet sind, öffnen Sie einen Browser, navigieren Sie zur [Tableau Server-Downloadseite](http://www.tableau.com/de-de/products/server/download), und laden Sie die 64-Bit-Version von Tableau Server herunter.
        
        **Hinweis:** Laut der erweiterten Standard-Sicherheitskonfiguration von Windows Server ist Internet Explorer für die Internetzone immer auf "Hoch" festgelegt. Diese Einstellung kann für die jeweilige Zone nicht geändert werden. Demzufolge müssen Sie beim Navigieren zu öffentlichen Sites mit Internet Explorer diese Sites der Liste der vertrauenswürdigen Sites hinzufügen.
    - **Kopieren Sie das Installationsprogramm auf den virtuellen Computer**. Wenn auf Ihrem Computer bereits eine Kopie des Tableau Server\-Installationsprogramms vorhanden ist, kopieren Sie es auf den virtuellen Computer. Erstellen Sie auf dem virtuellen Computer einen Ordner für das Installationsprogramm. Laden Sie von Ihrem Computer die Tableau ServerInstallationsdatei (z. B. TableauServer-64bit-10.5.exe) in die Instanz hoch.
2. Führen Sie das Tableau Server\-Installationsprogramm auf dem virtuellen Computer aus, um den Server-Installationsprozess zu starten. Der Installationsprozess funktioniert genau so wie auf jedem anderen Server. Weitere Informationen finden Sie unter [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server/de-de/install_config_top.htm).

## Schritt 6: Greifen Sie über einen Remote-Browser auf Tableau Server zu

Stellen Sie sicher, dass Benutzer auf die Alibaba Cloud ECS-Instanz zugreifen können, auf der Sie installiert Tableau Serverhaben.

1. Klicken Sie in der Elastic Compute Services-Konsole auf **Instanzen**, wählen Sie Ihre Instanz in der Liste aus und suchen Sie dann nach der externen IP-Adresse.
2. Öffnen Sie auf einem anderen Computer (nicht auf der Instanz) einen Browser.
3. Geben Sie im Browser die externe IP-Adresse des Tableau Server ein, das Sie auf der Instanz installiert haben. Beispiel: `http://13.64.47.61`.
4. Melden Sie sich mithilfe der Anmeldeinformationen für den Administratorbenutzer an, den Sie am Ende des Installationsvorgangs erstellt haben. Nach der Anmeldung sehen Sie die Tableau Server-Seite "Inhalt".

## Schritt 7: Veröffentlichen Sie Daten in Tableau Server auf Ihrer ECS-Instanz

Nachdem Sie Tableau Server auf einer ECS-Instanz erstellt haben, können Benutzer in Ihrer Organisation Arbeitsbücher und Datenquellen auf den Server veröffentlichen. Der Prozess funktioniert genau so wie wenn Tableau Server vor Ort installiert ist, außer dass sich die Benutzer auf dem Server, der auf der ECS-Instanz läuft, anmelden müssen.

Bevor Sie Veröffentlichungen durch Benutzer zulassen, stellen Sie sicher, dass die einzelnen Benutzer in Tableau Server mit der Site-spezifischen Rolle des Herausgebers erstellt wurden und dass sie über Herausgeber-Berechtigungen verfügen. Weitere Informationen finden Sie unter [Hinzufügen von Benutzern zu Tableau Server](https://help.tableau.com/current/server/de-de/users_add.htm).

Zum Veröffentlichen von Arbeitsmappen und Datenquellen in Tableau Server müssen sich die Benutzer mithilfe der IP-Adresse für den Cloud-Server und der ihnen zugewiesenen Anmeldeinformationen bei dem Server anmelden. Weitere Informationen dazu finden Sie unter [Veröffentlichen von Arbeitsmappen auf einem Tableau Server](https://help.tableau.com/current/pro/desktop/de-de/help.htm).

## Schritt 8: Verwalten von Tableau Server-Lizenzen

Sie müssen Ihre Tableau Server-Lizenzen nicht verwalten, wenn Sie Ihre ECS-Instanz mithilfe Alibaba Cloud-Konsole oder aus der Instanz selbst schließen. Wenn Sie [eine Instanz](https://www.alibabacloud.com/help/doc-detail/25441.htm) über die ECS-Konsolestoppen, kann es dennoch zu Gebühren für die Instanz kommen.

Das Löschen einer Instanz gibt all ihre Ressourcen frei, einschließlich externer Speicherung. Sie könnten Ihre Instanz löschen, wenn Si sie nicht länger benötigen. Deaktivieren Sie immer Ihre Tableau Server Lizenz, bevor Sie Ihre Instanz schließen und löschen.

Vor dem Löschen Ihrer Instanz gehen Sie wie folgt vor:

1. Melden Sie sich auf Ihrer Instanz an.
2. Erstellen Sie ein Backup von Tableau Server und kopieren Sie dann die `.tsbak` Datei an eine andere Stelle, z. B. [Alibaba Cloud Object Storage Service](https://www.alibabacloud.com/help/doc-detail/31817.htm), worauf dann Zugriff besteht, wenn die Instanz nicht mehr verfügbar ist. Weitere Informationen dazu finden Sie unter [Durchführen einer vollständigen Sicherung und Wiederherstellen von Tableau Server](https://help.tableau.com/current/server/de-de/backup_restore.htm).
3. Verwenden Sie den Befehl [tsm licenses deactivate](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMDeactivate), um Ihren Tableau Server\-Lizenzschlüssel zu deaktivieren. Sie können Ihren virtuellen Computer nun herunterfahren und löschen.