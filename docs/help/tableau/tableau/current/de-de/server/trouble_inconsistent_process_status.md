---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a21d03e8adc9e87c47513936b008532267deff8721c27576827fabbc024b95c7
title: Problembehebung für inkonsistenten Prozessstatus
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/trouble_inconsistent_process_status.md
canonical_url: https://help.tableau.com/current/server/de-de/trouble_inconsistent_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9807e0fbb93d9bf3d1e17238da3a9e7c04b6f303f55c216da9ff54f6b95d3402
description: Troubleshoot inconsistent process status caused by network interfaces.
---
[Zum Hauptinhalt springen](#main-content)

# Problembehebung für inkonsistenten Prozessstatus

**Haftungsausschluss:** Dieses Thema enthält Informationen über ein Drittanbieterprodukt. Die Angabe dieser Informationen bedeutet keine Bevorzugung dieses Produkts, sondern ist lediglich ein Service für unsere Kunden. Bitte beachten Sie: Die Verweise auf Inhalte von Drittanbietern werden so weit wie möglich richtig und aktuell gehalten. Änderungen an den hier dargelegten Angaben bleiben jedoch vorbehalten, sobald Änderungen am Produkt des Drittanbieters vorgenommen werden.

Beheben Sie die Probleme mit dem Tableau Server-Prozessstatus anhand der Vorschläge in diesem Thema. Zusätzliche Informationen über Problembehebungsschritte auf Grundlage des auf der Seite "Status" angezeigten Prozessstatus finden Sie im Thema über das [Problembehandlung bei Serverprozessen](https://help.tableau.com/current/server/de-de/service_status_troubleshoot.htm).

## Problem

Wenn Tableau Server mit mehreren Netzwerkkarten konfiguriert ist, zeigt die Seite "Status" einen inkonsistenten oder fehlerhaften Prozessstatus. Diese potenziellen Inkonsistenzen und Unrichtigkeiten können dazu führen, dass auch andere Funktionen wie Warnungen oder Benachrichtigungen unzuverlässig arbeiten.

## Umgebung

- Tableau Server 2021.2 und höher
- Tableau Server-Computer mit mehreren Netzwerkkarten (NICs)

## Lösung

Zur Problembehebung deaktivieren Sie die zweite NIC, oder weisen Sie den einzelnen NICs auf dem Computer jeweils bestimmte Metriken zu.

**Hinweis:** Dieses Problem lässt sich nicht allein dadurch beheben, indem das DNS aktualisiert oder lokale Weiterleitung in der Datei „etc\\hosts“ verwendet wird, um auf die bevorzugte IP-Adresse zu verweisen – es müssen auch die folgenden Schritte durchgeführt werden. Weitere Informationen hierzu finden Sie unter [Die Fehler „No Tableau Server user found“ (Kein Tableau Server-Benutzer gefunden) und „DataServiceFailure“ treten gelegentlich in einer Umgebung mit mehreren Netzwerkschnittstellen (NICs) auf](https://help.salesforce.com/s/articleView?id=001472466&type=1).

### Zuweisen von Metriken für die einzelnen Netzwerkkarten

Eine Metrik gibt die "Kosten" für die Nutzung einer Netzwerkkarte an. Je höher die Metrik, desto teurer ist ihre Nutzung. Standardmäßig ist in Windows die Option "Automatische Metrik" aktiviert; Sie können den einzelnen Netzwerkkarten jedoch auch manuell Metriken zuweisen und so die bevorzugte Netzwerkkarte festlegen. Je niedriger der Wert einer Metrik, desto stärker wird die Schnittstelle bevorzugt.

So konfigurieren Sie die Metriken für eine Netzwerkkarte manuell:

1. Klicken Sie in der Systemsteuerung auf Netzwerk und Internet.
2. Klicken Sie auf Netzwerk- und Freigabecenter.
3. Klicken Sie auf Adaptereinstellungen ändern.
4. Klicken Sie mit der rechten Maustaste auf eine Netzwerkkarte, und klicken Sie auf Eigenschaften.
5. Wählen Sie Internetprotokoll Version 4 (TCP/IPv4), und klicken Sie auf Eigenschaften.
6. Klicken Sie auf der Registerkarte "Allgemein" auf Erweitert.
7. Deaktivieren Sie auf der Registerkarte "IP-Einstellungen" die Option Automatische Metrik, und geben Sie die gewünschte Metrik in das Feld Schnittstellenmetrik ein.
    
    Die Metrik gibt die Kosten für die Nutzung der Schnittstelle an; weisen Sie daher der bevorzugten Schnittstelle einen niedrigeren Wert als der oder den anderen Schnittstellen auf dem Computer zu.

Wiederholen Sie dieses Verfahren für die anderen Schnittstellen, und weisen Sie ihnen jeweils eine Metrik gemäß der gewünschten Reihenfolge zu. Die Schnittstelle, die letztlich für Tableau Server zum Einsatz kommt, sollte die bevorzugte Schnittstelle sein und die niedrigste Metrik aufweisen. Weisen Sie der bevorzugten Netzwerkkarte beispielsweise die Metrik 5 zu und der sekundären Schnittstelle die Metrik 10.

**Haftungsausschluss:** Links zu externen Websites werden so weit wie möglich richtig, aktuell und relevant gehalten. Tableau kann jedoch nicht die Richtigkeit oder Aktualität des Inhalts auf den Seiten externer Anbieter gewährleisten. Bei Fragen zu den Inhalten wenden Sie sich direkt an die externe Website.

Weitere Informationen zu Windows und zur Funktion der Metriken für IP-Routen finden Sie in der folgenden Microsoft-Dokumentation:

- [https://support.microsoft.com/de-de/kb/299540](https://support.microsoft.com/de-de/kb/299540)
- [https://technet.microsoft.com/de-de/library/cc771274.aspx](https://technet.microsoft.com/de-de/library/cc771274.aspx)