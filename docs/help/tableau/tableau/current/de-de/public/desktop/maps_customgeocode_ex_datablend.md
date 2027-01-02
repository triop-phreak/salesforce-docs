---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f3abd817e58155af052670f6ba3e61512ac62866bea40ab2f4f16b531495823
title: Verschmelzen von geografischen Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_customgeocode_ex_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_customgeocode_ex_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bf11f14d195e6b0b3a97695a07356b3012c4acc04bb53ec973920f0eb0cda7c
description: Example of blending geographic data to plot custom locations on a map.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verschmelzen von geografischen Daten

In diesem Beispiel wird veranschaulicht, wie geografische Daten in Tableau mit zwei kleinen Beispieldatenquellen verschmolzen werden. Befolgen Sie die Schritte in diesem Thema, um zu erfahren, wie Sie eine Datei erstellen können, die Ihre geografischen Daten definiert, zwei Datenquellen verschmilzt und die folgende Kartenansicht mithilfe der zwei Datenquellen erstellt.

Die eingebettete Ansicht unten zeigt zwei bekannte Gegenden auf der ganzen Welt, und sie wurde durch das Verschmelzen von geografischen Daten mit einer anderen Datenquelle erstellt. Bewegen Sie den Mauszeiger auf die Markierungen in der Ansicht, um Informationen über jede Gegend anzuzeigen. Wenn Sie die Schritte in diesem Thema befolgen möchten, klicken Sie in der folgenden Ansicht auf Herunterladen, und wählen Sie dann Tableau-Arbeitsmappe aus. Dadurch wird die Ansicht in Tableau Desktop geöffnet.

## Schritt 1: Erstellen Sie eine Datei, die Ihre geografischen Daten definiert.

Wenn Sie über eine Datenquelle mit geografischen Informationen verfügen, die in Tableau nicht automatisch geocodiert werden, müssen Sie zunächst eine zweite Datenquelle erstellen, die die Breiten- und Längengradwerte für diese Informationen definiert. Sie verbinden diese Datei später in Tableau Desktop, und Sie verschmelzen sie mit Ihrer ursprünglichen Datenquelle.

Erstellen Sie eine zweite Datenquelle mit den folgenden Informationen:

- **Spalte für geografischen Namen**: Diese Spalte enthält geografische Informationen, die Sie in einer Kartenansicht plotten möchten, und sie stimmt für gewöhnlich mit dem Namen einer geografischen Spalte in Ihren ursprünglichen Daten überein. Wenn Ihre ursprüngliche Datenquelle beispielsweise eine Spalte mit dem Namen "Straße" aufweist, sollte Ihre zweite Datenquelle ebenfalls eine Spalte mit dem Namen "Straße" aufweisen. Die Daten in dieser Spalte wären dann alle Straßen, die Sie in einer Kartenansicht plotten möchten.
    
    Wenn die Spalte nicht mit dem Namen einer geografischen Spalte in Ihrer ursprünglichen Datenquelle übereinstimmt, müssen Sie möglicherweise die Beziehungen zwischen Ihren zwei Datenquellen in Tableau Desktop bearbeiten. Weitere Informationen finden Sie in [Schritt 3](#Step3).
    
    Abschließend sollte diese Spalte nicht mit den Namen von geografischen Rollen übereinstimmen, die bereits in Tableau vorhanden sind, beispielsweise **Bezirk**, **Ortskennzahl** oder **CBSA/MSA**.
    
    **Hinweis:** Bei den Daten in diesen Spalten kann es sich um Zeichenfolgen oder Zahlen handeln. Wenn es sich bei Ihren Standorten jedoch um Nummern handelt, insbesondere Nummern mit vorangestellten Nullen (beispielsweise 00501), muss der Datentyp des Felds in Tableau in jedem Fall auf Zeichenfolge festgelegt sein. Weitere Informationen finden Sie unter [Datentypen](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_datatypes.htm).
- **Spalten "Breitengrad" und "Längengrad"**: Die Werte in diesen Spalten müssen in Dezimalgraden angegeben werden (beispielsweise 47,651808, -122,356881).

Im Folgenden finden Sie ein Beispiel einer Originaldatenquelle mit geografischen Standorten und eine zweite Datenquelle, die diese geografischen Standorte definiert.

<table><colgroup><col><col></colgroup><tbody><tr><td><b>Ursprüngliche Datenquelle</b></td><td><b>Zweite Datenquelle</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/blend_geodata2.png" alt="Ein Ausschnitt aus einer Tabelle über Theater mit den folgenden Spaltenüberschriften: Name, geschätzte Sitzplätze und Adresse."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/blend_geodata1.png" alt="Ein Teil einer Tabelle mit den folgenden Spaltenüberschriften: Straßenadresse, Breitengrad und Längengrad."></td></tr></tbody></table>

## Schritt 2: Herstellen einer Verbindung zu den Datenquellen

1. Stellen Sie eine Verbindung zur ursprünglichen Datenquelle her.
2. Stellen Sie eine Verbindung zur Datenquelle her, die Ihre geografischen Daten definiert.
    
    ![Datenbereich mit den Dimensionen „Name“, „Straßenadresse“ und „Kennzahlnamen“.](/tableau/current/de-de/public/desktop/de-de/Img/blend_geodata3.png)

## Schritt 3: Bearbeiten von Beziehungen

(Optional) Wenn die zwei Datenquellen denselben Spaltennamen verwenden, sollten Ihre Daten automatisch verschmolzen werden, wenn Sie der Ansicht Felder hinzufügen. Wenn jedoch die von Ihnen zum Definieren Ihrer geografischen Daten erstellte Datei nicht denselben Spaltennamen wie die geografischen Daten in Ihrer ursprünglichen Datenquelle aufweist, müssen Sie mithilfe der Option Beziehungen bearbeiten eine Beziehung zwischen diesen zwei Feldern erstellen. Weitere Informationen zum Bearbeiten von Beziehungen finden Sie im Abschnitt [Verschmelzen von Daten](https://help.tableau.com/current/public/desktop/de-de/multiple_connections.htm#step4relationships).

### Schritt 4: Zeichnen der Daten in einer Kartenansicht

1. Wählen Sie im Bereich Daten die zweite Datenquelle aus, die Ihre geografischen Daten definiert. Weisen Sie unter Kennzahlen die geografische Rolle Breitengrad dem Feld Breitengrad und die geografische Rolle Längengrad dem Feld Längengrad zu. Weitere Informationen finden Sie im Thema über das [Zuweisen geografischer Rollen](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm).
    
    ![Weisen Sie Feldern geografische Rollen zu..](/tableau/current/de-de/public/desktop/de-de/Img/blend_geodata4.gif)
2. Wählen Sie im Bereich Daten die ursprüngliche Datenquelle aus, und ziehen Sie dann das in einer Karte zu plottende Feld auf der Karte **Markierungen** zu **Detail**.
    
    ![Ziehen Sie ein Dimensionsfeld auf das Detail.](/tableau/current/de-de/public/desktop/de-de/Img/blend_geodata5.gif)
    
    **Hinweis:** Dieses Feld sollte einen Zeichenfolgendatentyp aufweisen und eine Dimension sein. Weitere Informationen über das Ändern des Datentyps eines Felds finden Sie unter [Datentypen](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_datatypes.htm).
3. Wählen Sie im Bereich Daten die zweite Datenquelle aus, und doppelklicken Sie dann auf Breitengrad und Längengrad, um sie zu den Containern Spalten und Zeilen hinzuzufügen.
    
    Das Linksymbol ![Ein rötlich-oranges Kettengliedsymbol.](/tableau/current/de-de/public/desktop/de-de/Img/blend_geodata8.png) zeigt an, dass das Feld Straße mit dem Feld Straße in der ursprünglichen Datenquelle verschmolzen wird. Das Symbol mit einer zerbrochenen Verknüpfung ![Symbol eines kaputten blauen Kettenglieds.](/tableau/current/de-de/public/desktop/de-de/Img/blend_geodata9.png) zeigt an, dass das Feld Straße mit dem Feld Straße in der ursprünglichen Datenquelle verschmolzen wird.
    
    ![In einem Datenbereich werden zwei Datensätze, Dimensionen sowie Optionen zum Filtern und Sortieren angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blend_geodata6.png)

Die Ansicht ist nun vollständig. Jede Markierung stellt eine Adresse aus der ursprünglichen Datenquelle dar.

![Eine Weltkarte mit blauen Markierungen, die die durchschnittliche Breite und Länge anzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/blend_geodata7.png)

## Siehe auch

[Unterschied zwischen Datenverschmelzung und benutzerdefinierter Geocodierung](https://help.tableau.com/current/public/desktop/de-de/maps_customgeocode_datablend.htm)