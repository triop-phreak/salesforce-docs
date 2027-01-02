---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 203938928e63efaf409821a9ca22f807ca129e6ad264c5e0a4bb89171abf229b
title: Verteilte Anforderungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/distrib_requ.md
canonical_url: https://help.tableau.com/current/server/de-de/distrib_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed2d4fdb3ee1b03d0c8b2ecad9e860348f2a5044922c4b88e2e005c9327f8431
description: Review hardware, software, and networking requirements for a multi-node Tableau Server cluster.
---
[Zum Hauptinhalt springen](#main-content)

# Verteilte Anforderungen

Stellen Sie sicher, dass die folgenden Anforderungen erfüllt sind, bevor Sie mit der Konfiguration eines Tableau Server-Clusters beginnen.

## Hardware

Die im Cluster verwendeten Computer müssen zwar die unter [Vor der Installation ...](https://help.tableau.com/current/server/de-de/requ.htm) beschriebenen Anforderungen erfüllen. Sie müssen jedoch nicht identisch sein.

## Hardware-Richtlinien für Hochverfügbarkeit

Die folgenden Richtlinien gelten für Systeme, die Sie für [Failover und Hochverfügbarkeit](https://help.tableau.com/current/server/de-de/distrib_ha.htm) verwenden:

- **Failover – drei Computer**: Zur Konfiguration eines Clusters für die Bereitstellung einer Failover-Unterstützung für die Dateispeicher- und Repository-Prozesse benötigen Sie mindestens drei Computer oder VMs: einen für den Tableau Server-Ausgangsknoten und die beiden anderen für weitere Knoten.
- **Mehrere Gateways – drei Computer und ein Lastenausgleich**: Durch Hinzufügen mehrerer Gateway-Prozesse zu Ihrer Tableau Server\-Installation und Verwenden eines Lastenausgleichs zur automatischen Verteilung von Anforderungen an diese Gateways wird die Zuverlässigkeit von Tableau weiter verbessert. Zum Konfigurieren eines Clusters, der Failover-Unterstützung und mehrere Gateways bereitstellt, müssen Sie einen Lastenausgleich hinzufügen, um Ihren drei Knoten umfassenden Cluster voranzustellen.
- **Unterstützung von Failover und mehreren Gateways – drei Computer und ein Lastenausgleichsmodul**: Um ein Cluster zu konfigurieren, das die oben genannten Punkte und Unterstützung für mehrere Gateways bereitstellt, benötigen Sie mindestens drei Computer oder VMs und einen Lastenausgleich, um den Cluster voranzustellen.
- **Hochverfügbarkeit – drei Computer und ein Load Balancer zum Lastenausgleich**: Für eine Konfiguration, die Hochverfügbarkeit bereitstellt, sind die oben beschriebenen Ressourcen erforderlich.
- **Ausgangscomputer**: Bei der Konfiguration für Hochverfügbarkeit führt der Tableau Server-Ausgangsknoten vermutlich nur wenige oder gar keine Tableau Server-Prozesse aus. Deshalb benötigt der Computer, der als Ausgangsknoten fungiert, nicht so viele Kerne wie die Computer, auf denen Ihre weiteren Knoten ausgeführt werden. Allerdings muss der Computer mit dem Ausgangsknoten über ausreichend Festplattenspeicher für Sicherungen verfügen, da während Sicherungs- und Wiederherstellungsprozessen auf diesen Computer zurückgegriffen wird. Zusätzlich zum Speicherplatzbedarf für die Sicherungsdatei benötigen Sie temporären Festplattenplatz. Weitere Informationen zu den Anforderungen an den Festplattenplatz finden Sie im Thema über die [Speicherplatznutzung für Sicherung und Wiederherstellung](https://help.tableau.com/current/server/de-de/db.htm#backupDiskSpace).

## Softwareanforderungen für Server mit mehreren Knoten

- Bei einer Installation mit mehreren Knoten muss auf allen Knoten die gleiche Version von Tableau Server ausgeführt werden.
- Alle Knoten in einem Cluster mit mehreren Knoten müssen über denselben Betriebssystemtyp und dieselbe Hauptversion dieses Betriebssystems verfügen. Zum Beispiel, alle Windows Server 2022-Knoten.
    
    Sie können eine Mehrknoteninstanz von Tableau Servers nicht auf einer Kombination aus Linux- und Windows-Knoten installieren.

## Installationsort

Der Installationsspeicherort für Tableau Server muss auf allen Knoten in einem Cluster identisch sein. Dies gilt unabhängig davon, ob Sie die Installation am Standardspeicherort oder an einem anderen Speicherort vornehmen.

## Netzwerk und Ports

- **Ports**: Wie bei jedem verteilten System müssen die verwendeten Computer oder VMs miteinander kommunizieren können. Informationen zur Bearbeitung der Port-Zuweisung durch Tableau Services Manager finden Sie unter [Tableau Services Manager-Ports](https://help.tableau.com/current/server/de-de/ports.htm).
- **Dieselbe Domäne**: Wenn Tableau Server in einer Windows Active Directory-Umgebung installiert ist, dann müssen alle Computer in einem Cluster Mitglieder derselben Domäne sein.
- **Latenz**: Die Netzwerklatenz zwischen Serverknoten kann sich auf die Tableau Server-Leistung auswirken. Beachten Sie mögliche Latenzprobleme, insbesondere wenn Sie Leistungsprobleme feststellen. Zum Reduzieren der Netzwerklatenz können Sie Maßnahmen ergreifen. So können Sie beispielsweise Ihre Gateways und Datenquellen in der Nähe von Tableau Server ermitteln.
- **Dienstkonto**: Das Konto ["Ausführen als"-Dienstkonto](https://help.tableau.com/current/server/de-de/runas.htm) des Servers, das für den Tableau Server-Ausgangsknoten festgelegt ist, muss auf jedem Computer im Cluster identisch sein.
    
    Wenn Sie in einer Active Directory-Umgebung ausführen, empfehlen wir, ein Domänenbenutzerkonto als Run As Dienstkonto auszuführen. Sie können zwar das Standardkonto für Netzwerkdienste auf jedem Knoten im Cluster belassen, dies hat sich aus Sicherheitsgründen jedoch nicht bewährt.
    
    Wenn Sie eine verteilte Bereitstellung in einer Windows-Arbeitsgruppe ausführen, müssen Sie für jeden Knoten im Cluster dasselbe Benutzerkonto und dasselbe Kennwort verwenden. Geben Sie in diesem Szenario das Run As Dienstkonto in TSM mithilfe eines Punkts (.) an, anstelle eines Computernamens an. Wenn das Run As Dienstkonto der Arbeitsgruppe z. B. `tableau-sa` ist, geben Sie in TSM`.\tableau-sa` an. Windows interpretiert die Syntax `.\` als äquivalent zu "Computername des lokalen Host".
- **Statische IP-Adressen**: Alle Computer, auf denen Tableau Server ausgeführt wird, entweder als einzelne Serverinstallation oder als Teil eines Clusters, müssen eine statische IP-Adresse besitzen .
- **Auffindbar**: Jeder Knoten im Cluster muss für andere Knotencomputer mithilfe von DNS oder einer lokalen Hostdatei auffindbar sein.
- **Zeitzone und Uhrzeit**: Jeder Knoten im Cluster muss sich in derselben Zeitzone befinden und ihre Systemuhren müssen synchronisiert sein. Dies geschieht möglicherweise automatisch. Wenn sich Ihre Knoten beispielsweise allesamt in der Active Directory-Domäne befinden, übernimmt dies der Domänencontroller. Wenden Sie sich an Ihre internen IT-Experten, wenn Sie nicht sicher sind, ob Ihr Cluster diese Anforderung erfüllt.

## Bewährte Methoden

Hier finden Sie einige Tipps, die Sie beachten sollten, bevor Sie mit der Installation und Konfiguration beginnen:

- **IP-Adressen oder Computernamen**: Wie oben erwähnt, muss jeder Computer im Cluster eine statische IP-Adresse verwenden.
- **CNAME-Datensatz**: Wenn Sie ein Lastenausgleichsmodul verwenden, nutzen die Benutzer unabhängig vom Gateway, das die Anfrage verarbeitet, den Namen dieses Moduls als Tableau Server-URL.
- **Anmeldeinformationen für das Benutzerkonto**: Sie benötigen für jeden Computer die Anmeldeinformationen für ein Benutzerkonto mit lokalen Administratorberechtigungen.
- **Sicherung**: Es hat sich bewährt, eine Sicherungskopie zu erstellen, bevor grundlegende Systemänderungen vorgenommen werden. Informationen zu weiteren Schritte finden Sie unter [Sichern der Tableau Server-Daten](https://help.tableau.com/current/server/de-de/db_backup.htm).
- **Verteilte Bereitstellung über Rechenzentren**: Tableau Server-Knoten sollten nicht auf mehreren verteilen Rechenzentren installiert werden. Die folgenden Beispiele beschreiben häufige Probleme, die bei der Verteilung von Knoten auf mehrere Rechenzentren auftreten:
    
    - Störungen der Netzwerkverbindung zwischen Knoten können dazu führen, dass einige Aufgaben fehlschlagen oder Tableau Server-Komponenten einen nicht lizenzierten Status erhalten.
    - Proxys und Firewalls zwischen Rechenzentren können möglicherweise die Kommunikationsfähigkeit der Tableau Server-Knoten untereinander beeinträchtigen.
    - Die Weiterleitung des Datenverkehrs zwischen geografisch verteilten Rechenzentren kann Latenz oder Engpässe bei der Datenübertragung verursachen, was zu niedriger Leistung und Zeitüberschreitungen bei der Verbindung führt.

## SSL

Wenn Sie beabsichtigen, SSL für einen Tableau Server-Cluster mit Hochverfügbarkeit, mehreren Gateways und einem Lastenausgleichsmodul zu konfigurieren ([weitere Informationen](https://help.tableau.com/current/server/de-de/distrib_ha.htm)), müssen Sie darauf achten, dass das SSL-Zertifikat für den Hostnamen des Lastenausgleichsmoduls ausgestellt wurde. Weitere Informationen finden Sie unter [Konfigurieren von SSL für den externen HTTP-Verkehr von und an Tableau Server](https://help.tableau.com/current/server/de-de/ssl_config.htm).