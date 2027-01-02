---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ffdcb44df5b33216355578acc58a1130195f62d5b6db2bac0152bf261c8c39b
title: Selbstständige Bereitstellung einer Tableau Server-Installation auf AWS in einer verteilten Umgebung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_aws_multiple_server.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_aws_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a47c2ecc166714634672fc43fe432a7978c9ebeae2be92223f0c2ddf2468926f
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Selbstständige Bereitstellung einer Tableau Server-Installation auf AWS in einer verteilten Umgebung

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server auf zwei virtuellen Maschinen (VMs) in einer verteilten Umgebung, auch als Cluster bezeichnet, ausführen. Wenn Sie jedoch Tableau Server in einer hochverfügbaren (HA) verteilten Umgebung ausführen möchten, müssen Sie drei oder mehr Amazon EC2-Instanzen desselben Typs und derselben Kapazität in Ihrer Amazon Virtual Private Cloud (VPC) starten und als weitere Knoten konfigurieren.

Im folgenden Szenario wird von drei Amazon EC2-Instanzen ausgegangen, auf denen jeweils Tableau Server installiert ist. Eine der Instanzen ist als Ausgangsknoten, die anderen beiden sind als weitere Knoten konfiguriert.

Die folgenden Schritte zeigen, wie Sie Tableau Server auf einem Cluster aus drei Amazon EC2-Instanzen in einer hochverfügbaren und skalierbaren Konfiguration installieren und bereitstellen.

## Schritt 1: Erstellen einer Virtual Private Cloud (VPC)

In den folgenden Schritte wird davon ausgegangen, dass eine Amazon VPC mit mindestens sechs Subnetzen (drei öffentlichen und drei privaten) in verschiedenen Availability Zones vorhanden ist (siehe unten). Denken Sie daran, statische IP-Adressen zu verwenden, wenn Sie Ihre IP-Adressen einrichten. Informationen zur Erstellung einer VPC mit öffentlichen und privaten Subnetzen finden Sie unter [Szenario 2: VPC mit öffentlichen und privaten Subnetzen (NAT)](http://docs.aws.amazon.com/AmazonVPC/latest/UserGuide/VPC_Scenario2.html) im Amazon Virtual Private Cloud-Benutzerhandbuch auf der AWS-Website.

![Diagramm einer virtuellen privaten Cloud mit drei Verfügbarkeitszonen.](/tableau/current/de-de/server/de-de/Img/ts_aws_three_az.png)

Starten Sie auf jedem der drei Subnetze in der VPC eine EC2-Instanz zur Verwendung als Remote Desktop-Gateways.

Weitere Informationen zum Starten einer Instanz und zum Herstellen einer Verbindung zu einer Windows-Instanz finden Sie unter [Getting Started with Amazon EC2 Windows Instances](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EC2Win_GetStarted.html) im Amazon EC2-Benutzerhandbuch für Windows-Instanzen auf der AWS-Website.

## Schritt 2 (optional): Erstellen eines AWS Directory Service für die VPC

Führen Sie die Schritte im Abschnitt [Erstellen eines Simple AD-Verzeichnisses](https://docs.aws.amazon.com/de_de/directoryservice/latest/admin-guide/how_to_create_simple_ad.html) im _Administration Guide_ unter _AWS Directory Service_ auf der AWS-Website aus, um in AWS ein vollständig verwaltetes, Samba-basiertes Verzeichnis zu erstellen. Wenn Sie mit Microsoft AD ein Verzeichnis erstellen, erstellt AWS Directory Service zwei Verzeichnisserver und DNS-Server. Die Verzeichnisserver werden aus Gründen der Redundanz auf verschiedenen Subnetzen in der Amazon VPC erstellt, damit auch bei einem Ausfall weiterhin auf das Verzeichnis zugegriffen werden kann.

Verwenden Sie die zwei in der Amazon VPC verfügbaren privaten Subnetze zur Erstellung des Microsoft AD, damit Sie Tableau Server für die Availability Zones ausführen können.

## Schritt 3: Bereitstellen von drei Amazon EC2-Instanzen

Stellen Sie in drei Availability Zones drei Amazon EC2-Instanzen bereit (siehe folgende Abbildung). Sie installieren Tableau Server auf dem ersten Knoten als Ausgangsserver, und Sie installieren Tableau Server auf den verbleibenden beiden Knoten als zusätzliche Server. Alle Instanzen sollten vom gleichen Typ sein und über dieselbe Kapazität verfügen.

Diese Amazon EC2-Instanzen können automatisch in der in Schritt 2 erstellten Simple AD-Domäne zusammengeführt werden, und zwar über die Konsole oder durch Befolgen der Schritte unter [Joining a Windows Instance to an AWS Directory Service Domain](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-join-aws-domain.html) im Amazon EC2-Benutzerhandbuch für Windows-Instanzen auf der AWS-Website.

![Diagramm einer Multizonenarchitektur auf AWS.](/tableau/current/de-de/server/de-de/Img/ts_aws_three_az_primary_worker_691x603.png)

Stellen Sie nach dem Starten der EC2-Instanzen von einer der als Remote Desktop Gateway (RDGW) fungierenden Instanzen aus eine Verbindung zu den Instanzen her, indem Sie die Anmeldeinformationen verwenden, die Sie für das lokale Administratorkonto entschlüsselt haben.

## Schritt 4: Installieren und Konfigurieren von Tableau Server

Installieren Sie Tableau Server auf den unter [Selbstständige Bereitstellung einer Tableau Server-Installation auf AWS in einer verteilten Umgebung](#Step3) erstellten Amazon EC2-Instanzen, und konfigurieren Sie eine der Instanzen als ursprünglichen Server und die restlichen als zusätzliche Server. Weitere Informationen zum Installieren und Konfigurieren von Tableau Server auf einem ursprünglichen Server und zusätzlichen Servern finden Sie unter [Installieren von Tableau Server auf zusätzlichen Knoten](https://help.tableau.com/current/server/de-de/install_additional_nodes.htm).

**Hinweis:** Beim Hinzufügen zusätzlicher Knoten in Amazon Web Services (AWS) kann es erforderlich sein, die Windows-Hostdatei zu bearbeiten, um einen Eintrag für jeden der zusätzlichen Knoten hinzuzufügen. Dies liegt daran, dass DNS keine Elastic Compute Cloud (EC2)-Instanznamen auflösen kann.

So bearbeiten Sie die Windows-Hostdatei:

1. Führen Sie Notepad als Administrator aus.
2. Öffnen Sie die Datei `C:\Windows\system32\drivers\etc\hosts`.
3. Fügen Sie für jeden der Knoten einen Eintrag in der Hostdatei hinzu. Jeder Eintrag sollte die IP-Adresse des Knotens gefolgt vom Domänennamen enthalten.
4. Speichern Sie die Datei.

## Schritt 5: Erstellen eines Lastenausgleichsmoduls für das Tableau Server-Cluster

Führen Sie die Schritte unter [Erste Schritte mit Elastic Load Balancing](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html) im Elastic Load Balancing-Benutzerhandbuch auf der AWS-Website aus, um ein Lastenausgleichsmodul in der VPC zu starten.

1. Wählen Sie unter [Schritt 1: Wählen Sie einen Load Balancer-Typ](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#select-load-balancer-type) die zwei öffentlichen Subnetze aus, wenn das Lastenausgleichsmodul öffentlich zugänglich sein soll. Aktivieren Sie andernfalls das Kontrollkästchen **Create an internal load balancer** (Internes Lastenausgleichsmodul erstellen), und wählen Sie die zwei privaten Subnetze aus.
    
    Wenn Sie das Lastenausgleichsmodul über einen öffentlichen Endpunkt offenlegen möchten, achten Sie darauf, Elastic Load Balancing mit SSL zu konfigurieren. Informationen hierzu finden Sie unter [Erstellen eines Load Balancers mit einem HTTPS-Listener](http://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-create-https-ssl-load-balancer.html) im Classic Load Balancer-Handbuch unter Elastic Load Balancing auf der AWS-Website.
2. Achten Sie unter [Schritt 2: Konfigurieren von Load Balancer und Listener](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#configure-load-balancer) der Anweisungen im Elastic Load Balancing-Benutzerhandbuch auf der AWS-Website darauf, dass die Sicherheitsgruppe so konfiguriert ist, dass der Zugriff nur über Port 80 oder Port 443 möglich ist, wobei die Quelle auf Hosts oder Gruppen von Hosts beschränkt ist, die auf Tableau Server zugreifen werden.
3. Unter [Schritt 4: Konfigurieren einer Zielgruppe](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#configure-target-group) können Sie in das Feld "Ping Path" den Wert "/" eingeben.
4. Wählen Sie unter [Schritt 5: Registrieren von Zielen hinsichtlich Ihrer Zielgruppe](http://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/load-balancer-getting-started.html#add-targets) die Tableau Server-Instanzen aus, und achten Sie darauf, dass **Enable CrossZone Load Balancing** (CrossZone-Lastenausgleich aktivieren) ausgewählt ist, damit das Lastenausgleichsmodul den Datenverkehr auf die Instanzen in mehreren Availability Zones verteilen kann.
5. Aktualisieren Sie Tableau Server, damit das Lastenausgleichsmodul verwendet wird. Weitere Informationen finden Sie unter [Hinzufügen eines Lastenausgleichs](https://help.tableau.com/current/server/de-de/distrib_lb.htm) in der Tableau Server-Hilfe.

Alternativ können Sie Tableau Server für die Zusammenarbeit mit einem Lastenausgleichsmodul konfigurieren, indem Sie die folgenden Schritte ausführen.

1. Erstellen Sie ein Subnetz für das Lastenausgleichsmodul mit einem CIDR-Block mit einer /27-Bitmaske für 32 IP-Adressen.
    
    **Hinweis**: Die von Elastic Load Balancing bereitgestellten IP-Adressen sind dynamisch und Tableau Server benötigt für diese Konfiguration eine Liste mit statischen IP-Adressen. Damit dies funktioniert, erstellen wir ein Subnetz mit dem kleinstmöglichen CIDR-Bereich, damit die IP-Adressen für das Lastenausgleichsmodul auf einen endlichen Satz beschränkt sind.
    
    Für die nächsten Schritte verwenden wir die TSM-Befehlszeilenschnittstelle, die standardmäßig zusammen mit Tableau Server installiert wird. Sie können die TSM-Befehlszeilenschnittstelle verwenden, um über die Befehlszeile administrative Aufgaben auf Tableau Server durchzuführen. Eine allgemeine Übersicht finden Sie unter [TSM-Befehlszeilenreferenz](https://help.tableau.com/current/server/de-de/tsm.htm) in der Tableau Server-Hilfe.
2. Geben Sie im bin-Verzeichnis von Tableau Server den folgenden Befehl ein, wobei "name" für die URL steht, die zum Erreichen von Tableau Server über das Lastenausgleichsmodul dient:
    
    `tsm configuration set gateway.public.host "name"`
3. Geben Sie den folgenden Befehl ein, wobei "server1", "server2" usw. die IP-Adressen des angegebenen CIDR-Bereichs der Subnetze für Elastic Load Balancing sind:
    
    `tsm configuration set gateway.trusted "server1,server2,..,server30"`
4. Übernehmen Sie die Änderungen:
    
    `tsm apply-pending-changes`
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).
5. Starten Sie den Server, damit die Änderungen wirksam werden.
    
    `tsm start`