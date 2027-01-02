---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c40bda6af392ad7fb1c0555e7f4214b51b1297442f91318d9c3cf29f02346cc
title: Microsoft Analysis Services
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_msas.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_msas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2f22628e8edc4d06d645580a930673efb701e6d433c0773efccecf9550919c0
description: Connect Tableau to a Microsoft Analysis Services database and set up the data source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Microsoft Analysis Services

In diesem Thema wird das Herstellen einer Verbindung zwischen Tableau und einer Microsoft Analysis Services-Datenbank sowie das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Remote-Cubedatei: Servername (oder URL, wenn die Verbindung zum Server über HTTP erfolgt)
- Lokale Cubedatei: Dateiname
- Authentifizierungsmethode: Windows-Authentifizierung oder Benutzername und Kennwort

Dieser Connector ist für Tableau Desktop auf einem Windows-Computer vorgesehen.

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Microsoft SQL Server Analysis Services aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Wählen Sie aus, ob eine Verbindung zu einer Remotecubedatei auf einem Server oder zu einer lokalen Cubedatei hergestellt werden soll.
        
        Um eine Verbindung zu einer Remote-Cubedatei herzustellen, wählen Sie die Option Server aus, und geben Sie den Namen des Servers in das Textfeld ein. Wenn Sie per HTTP eine Verbindung zum Server herstellen, können Sie die URL als Servernamen eingeben.
        
        Wählen Sie zum Herstellen einer Verbindung zu einer lokalen Cubedatei die Option Lokale Cubedatei und dann die Option Durchsuchen aus, um auf Ihrem Computer auf die Cubedatei zuzugreifen.
    2. Legen Sie fest, wie Sie sich beim Server anmelden möchten. Geben Sie an, ob die Windows-Authentifizierung oder eine bestimmte Benutzername/Kennwort-Kombination verwendet werden soll. Falls der Cube kennwortgeschützt ist und Sie sich in keiner Kerberos-Umgebung befinden, müssen Sie Ihren Benutzernamen und das Kennwort eingeben.
        
        Geben Sie an, ob die Windows-Authentifizierung oder eine bestimmte Benutzername/Kennwort-Kombination verwendet werden soll.
    3. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie eine Datenbank aus.
    3. Wählen Sie einen Cube aus der Datenbank aus.
    4. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.

## Inkompatible Kennzahlen und Dimensionen

Wenn Sie in Tableau mit einem Microsoft Analysis Services-Cube Ansichten erstellen, werden möglicherweise einige Felder grau hervorgehoben, oder in einem Feld der Ansicht wird ein Achtungssymbol mit der Meldung "Diese Kennzahl ist mit einer oder mehreren Dimensionen in dieser Ansicht nicht kompatibel" angezeigt. Dies ist damit begründet, dass möglicherweise Kennzahlen und Dimensionen vorliegen, bei denen ein gemeinsames Platzieren in einer Ansicht nicht sinnvoll ist. So verfügen Sie beispielsweise über eine Kennzahl für die Umsatzquote. Es wäre in diesem Fall nicht sinnvoll, diese Kennzahl zusammen mit einer Dimension, die Produkte enthält, in eine Ansicht zu platzieren, wenn Produkte nicht mit Umsatzquoten verknüpft sind.

![Neben dem Feld im Bereich "Zeilen" wird ein Warnsymbol angezeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/msas1.png)

Mit Tableau können Sie die Dimensionen und Kennzahlen ermitteln, die in Kombination eine sinnvolle Datenanalyse ermöglichen. Dabei werden nicht miteinander in Zusammenhang stehende Dimensionen und Kennzahlen grau hervorgehoben. Daher werden im vorherigen Beispiel die Produktdimensionen grau hervorgehoben, sobald Sie die Kennzahl für die Umsatzquote in einen Container platzieren. Grau hervorgehobene Dimensionen sind nicht deaktiviert und können der Ansicht hinzugefügt werden. Wenn Sie eine nicht kompatible Kennzahl zur Ansicht hinzufügen, wird die Kennzahl mit einem Warnsymbol gekennzeichnet. Weitere Informationen zum Arbeiten mit Cubes finden Sie unter [Cube-Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/cubes.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.