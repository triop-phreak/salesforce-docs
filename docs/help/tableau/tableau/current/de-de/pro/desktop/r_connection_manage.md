---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3848df4f5eaae90ffb1941429376af7edca87a40380aaa51eab9b35d77eda3d
title: Übergeben von Ausdrücken mit Analyse-Erweiterungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07b181e2aca645dbe84ad6c04e39a333e5ed46367aef45d2d382439c0aaae5a5
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Übergeben von Ausdrücken mit Analyse-Erweiterungen

Ab Version 2021.2 können Sie für jede Site mehrere Verbindungen mit Analyse-Erweiterungen konfigurieren.Versionen vor 2021.2 sind auf eine einzige Analyse-Erweiterung pro Site beschränkt.

Sobald Sie eine Verbindung zu einer Analyse-Erweiterung hergestellt haben, können Sie über berechnete Felder mit dem externen Dienst kommunizieren.Jedes berechnete Feld verwendet die [SCRIPT-Funktionen für Ausdrücke](#SCRIPT), die als Tabellenberechnung dienen.

**Wichtig:** Ab Version 2026.3.0 werden neue Rserve-Verbindungen standardmäßig über HTTP anstatt TCP hergestellt.Sie können weiterhin Rserve-Verbindungen über TCP konfigurieren, und obwohl es derzeit keinen Veraltungstermin für TCP-Verbindungen gibt, _werden_ diese eines Tages veraltet sein.

Sobald TCP veraltet ist, erfordern alle Verbindungen zu Rserve HTTP.Wir empfehlen Ihnen, Ihre bestehenden Rserve-TCP-Verbindungen auf HTTP zu migrieren, bevor TCP veraltet ist.Wenn Sie dies jetzt tun, müssen Sie keine weiteren Änderungen vornehmen, sobald Rserve TCP vollständig veraltet ist.Einzelheiten über das Umstellen einer vorhandenen Rserve-Verbindung von TCP auf HTTP finden Sie unter „Migrieren von Rserve-Verbindungen von TCP zu HTTP“ in der [Tableau Cloud](https://help.tableau.com/current/online/de-de/rserve_tcp_to_http.htm)\- oder Tableau Server-Dokumentation ([Windows](https://help.tableau.com/current/server/de-de/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/rserve_tcp_to_http.htm)).

## Konfigurieren einer Analytics-Erweiterung

Tableau unterstützt Verbindungen zu Analytics-Erweiterungen über eine Auswahl von SCRIPT-Funktionen.Bevor Sie SKRIPT-Funktionen an Ihre Analyse-Erweiterung übergeben können, müssen Sie die Verbindung zum Dienst konfigurieren.

1. Klicken Sie in Tableau Desktop auf das Menü Hilfe und wählen Sie dann Einstellungen und Leistung > Verbindung mit Analyse-Erweiterungen verwalten aus.Wählen Sie die Analyse-Erweiterung aus, mit der Sie sich verbinden möchten.MATLAB\-Verbindungen werden von der Analyse-Erweiterungen-API verwaltet.
    
    ![Ein Dialog mit möglichen Verbindungstypen, einschließlich Tabpy, Einstein Discovery, Rserve und Analytics Extension API](/tableau/current/de-de/pro/desktop/de-de/Img/external_analytics_01.png)
2. Wählen Sie Ihren Analysedienst aus, und konfigurieren Sie ihn.
    
    <table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Wenn Sie <span class="uicontrol">Einstein Discovery</span> verwenden, wählen Sie Aktivieren aus.Ihr Standardbrowser wird geöffnet, sodass Sie die Verbindung zu Salesforce autorisieren können.Gehen Sie nach der Verbindung in diesem Hilfethema zum Abschnitt <a href="#Einstein" class="xref">Einstein Discovery</a>, um fortzufahren.</td><td>Für alle anderen Dienste (TabPy, MatLab und Rserve) wird eines der folgenden Dialogfelder angezeigt.Beachten Sie, dass Rserve-Verbindungen ab Version&nbsp;2026.3.0 standardmäßig HTTP verwenden, Ihnen jedoch die Option bieten, das ältere TCP zu verwenden.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/external_analytics_05.png" alt="Ein Dialogfeld mit einer Meldung zur Verbindungsherstellung mit Einstein Discovery."></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/external_analytics_04.png" alt="Formular „Analyse-Erweiterungsverbindung verwalten“."></td></tr></tbody></table>
3. Geben Sie einen Servernamen unter Verwendung einer Domäne oder IP-Adresse ein, oder wählen Sie einen aus.
    
    Wenn für Ihren Server die SSL-Verschlüsselung verwendet wird, wählen Sie die Option SSL erfordern aus.Tableau liest Zertifikate, die im Schlüsselspeicher des Betriebssystems installiert sind, um die geschützte Verbindung herzustellen.
    
    Hinweis: Tableau unterstützt nur PEM-codierte Zertifikate, wenn eine Verbindung mit TabPy oder Rserve hergestellt wird.
4. Geben Sie einen Port an.
    - Port 6311 ist der Standardport für Volltext-Rserve-Server.
    - Port 4912 ist der Standardport für SSL-verschlüsselte Rserve-Server.
    - Port 9004 ist der Standardport für TabPy.
5. Klicken Sie auf Verbindung testen.
6. Klicken Sie auf Speichern.

Wenn keine Verbindung hergestellt werden kann, wird eine Fehlermeldung angezeigt.Klicken Sie in der Meldung auf Details einblenden, um vom Server zurückgegebene Diagnoseinformationen anzuzeigen.

### Konfigurieren von Analyse-Erweiterungen in der Webdokumenterstellung

Bei der Verwendung der Tableau Cloud\-Webdokumenterstellung wählen Sie Analyse > Analyse-Erweiterung > Verbindung verwalten....

Wählen Sie den gewünschten Verbindungstyp aus und geben Sie dann die erforderlichen Verbindungsinformationen ein.

![der Dialog zum Bearbeiten der Verbindung für Tabpy](/tableau/current/de-de/pro/desktop/de-de/Img/analytics-extensions-edit-connection.png)

- Informationen zu Tableau Server finden Sie unter „Konfigurieren einer Verbindung mit Analyse-Erweiterung“ ([Windows](https://help.tableau.com/current/server/de-de/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/config_r_tabpy.htm)).

### Verwenden von Analyse-Erweiterungen in der Webdokumenterstellung

Um eine Analyse-Erweiterung zu verwenden, wählen Sie Analyse > Analyse-Erweiterung > Explorer für benutzerdefinierte Funktionen…. Wählen Sie dann die Analyse-Erweiterung aus, die Sie für die Arbeitsmappe verwenden möchten.Pro Arbeitsmappe kann nur eine Analyse-Erweiterung verwendet werden.

![Der Dialog „Analytics Extensions Connections“ zeigt die Auswahl einer Tabpy-Verbindung.](/tableau/current/de-de/pro/desktop/de-de/Img/analytics-extensions-choose-connection.png)

## SCRIPT-Funktionen für Ausdrücke

Es steht ein Satz mit vier SCRIPT-Funktionen zur Verfügung, um Ausdrücke an Analyse-Erweiterungen weiterzuleiten und ein Ergebnis abzurufen.Es handelt sich um folgende Funktionen:

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

Details und Beispiele finden Sie unter [SCRIPT\_-Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm#SCRIPTfunc).

Die Verbindung mit einer Analyse-Erweiterung erfordert viel Netzwerkleistung. Daher ist es effizienter, nach Möglichkeit alle Daten auf einmal weiterzugeben als individuelle Zeilenwerte.Wenn Sie beispielsweise die Adressierung auf Zelle festlegen (z. B. wenn Sie auf das Feld in der Ansicht klicken und Berechnen mit > Zelle wählen), nimmt Tableau pro Zeile (erstellt von jeder Markierung in der Visualisierung) einen eigenen Abruf bei der Analyse-Erweiterung vor.Abhängig vom Datenvolumen kann das in einer sehr großen Anzahl von Einzelanrufen münden.

**Hinweis**: Aufrufe erwarten, dass eine einzelne Spalte mit der gleichen Anzahl von Zeilen zurückgegeben wird, die an die Funktion gesendet wurden.

Der einfachste Weg, um sicherzustellen, dass die Analyse-Erweiterung effizient aufgerufen wird, besteht darin, zu Tabellenberechnung bearbeiten zu navigieren und Spezifische Dimensionen auszuwählen. Aktivieren Sie dann das Kontrollkästchen neben jeder Dimension, um diese Dimension für die Adressierung festzulegen.So wird ein einzelner Aufruf einer Analyse-Erweiterung für die gesamte Visualisierung generiert.Alle nicht aktivierten Dimensionen werden partitioniert. Dadurch wird für jedes Mitglied in der Visualisierung ein separater Aufruf generiert.Wenn die Visualisierung viele Markierungen enthält, ist es empfehlenswert, die Option Automatische Aktualisierungen anhalten auszuwählen, während Dimensionen ausgewählt werden. So verhindern Sie häufige Durchläufe der Berechnung, bevor sie ordnungsgemäß berechnet wird.

![](/tableau/current/de-de/pro/desktop/de-de/Img/r_extentions_IMG.png)

## Direktes Abfragen externer Analysemodelle

Eine Folge von vier Funktionen kann ein bereitgestelltes Modell in Ihrer Analyse-Erweiterung direkt abfragen.Dies kann es Ihnen ersparen, langwierige Berechnungen in eine Skriptfunktion zu schreiben.Zusammen werden diese Funktionen als die `MODEL_EXTENSION`\-Funktionen bezeichnet, und wie bei den oben erwähnten Skriptfunktionen gibt es vier Iterationen:

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

Der einzige Unterschied besteht darin, was für Werte jede dieser Funktionen zurück gibt.So gibt zum Beispiel eine `MODEL_EXTENSION_BOOL`\-Funktion einen booleschen Wert zurück.Um die MODEL\_EXTENSION-Funktionen zu verwenden, benötigen Sie ein bereitgestelltes Modell in Ihrem externen Analysedienst, und der externe Analysedienst muss direkte Abfragen dieses Modells zulassen.

Hinweis: Derzeit werden MODEL\_EXTENSION-Funktionen nur von TabPy\-Modellen unterstützt.

### Bestandteile der MODEL\_EXTENSION-Funktion

![](/tableau/current/de-de/pro/desktop/de-de/Img/r_extentions_IMG_4.png)

**A.**Das Modell, das Sie aufrufen.Der Modellname muss mit dem bereitgestellten Modell übereinstimmen.  
**B.**Die Eingaben des Modells.Was für Eingaben von dem von Ihnen verwendeten Modell erwartet werden, erfahren Sie von Ihrem Administrator.  
**C.**Die Werte, die von Tableau an das Modell übergeben werden.

Details und Beispiele finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

Da es sich bei diesen SCRIPT-Funktionen um Tabellenberechnungen handelt, finden Adressierungs- und Partitionierungskonzepte Anwendung.(Eine Erklärung dieser Konzepte finden Sie unter [Grundlagen: Adressierung und Partitionierung](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations.htm#Basics).)In Tableau erfolgt pro Partition ein Aufruf der Analyse-Erweiterung.Das bedeutet, dass für jede Dimension, nach der die Berechnung partitioniert wird, ein Aufruf für jedes in der Visualisierung vorhandene Element dieser Dimension erfolgt.Aus diesem Grund wird empfohlen, Dimensionen für die Adressierung festzulegen, sofern keine Partitionierung erforderlich ist.

## TabPy

Python ist eine weit verbreitete höhere Mehrzweckprogrammiersprache.Indem Sie über Python Befehle an eine Analyse-Erweiterung senden, können Sie beispielsweise die Kundenabwanderung vorhersehen oder eine Sentimentanalyse durchführen.

Tableau Python Server (TabPy) ist Teil von Tableaus wachsender Palette an Erweiterungsmöglichkeiten.Um TabPy zu installieren, besuchen Sie diese [GitHub-Seite](https://github.com/tableau/TabPy).Weitere Informationen zu den möglichen Anwendungen von Python in Tableau finden Sie unter [Erstellen erweiterter Analyseanwendungen mit TabPy](https://www.tableau.com/de-de/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916).

### Custom Functions Explorer für bereitgestellte Modelle

Implementierte Modelle können Schemainformationen enthalten, die eine Beschreibung, den Typ der Argumente, die sie annehmen, ihre Ausgabe und ähnliche Dokumentation umfassen.Der Custom Function Explorer kann dieses Schema lesen und eine zeitpunktbezogene Dokumentation für diejenigen bereitstellen, die das Modell verwenden.

Beispielsweise kann das bereitgestellte Modell `translateToEnglish` so aussehen:

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

Der Custom Functions Explorer stellt diese Informationen dar und zeigt dem Benutzer genau, wofür das Modell gedacht ist und was aktualisiert werden muss, damit die Daten importiert werden können.

![Custom Functions Explorer, der die Beschreibung, Eingaben, Ausgaben und Syntax eines bereitgestellten Modells darstellt.](/tableau/current/de-de/pro/desktop/de-de/Img/custom_function_explorer.png)

#### Verwenden des Custom Functions Explorer

Abhängig von Ihrer aktuellen Konfiguration müssen Sie möglicherweise einige oder alle dieser Schritte ausführen:

1. Stellen Sie einen TabPy-Server bereit.Informationen dazu finden Sie in der [TabPy-Dokumentation auf GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function).
    - **Hinweis**: Der Explorer für benutzerdefinierte Funktionen erfordert TabPy Version 2.12.2 oder höher.Um Ihre TabPy-Version zu aktualisieren, lesen Sie die [GitHub-Dokumentation](https://github.com/tableau/TabPy/blob/master/docs/server-install.md).
2. Starten Sie einen Tabpy-Server mit einem bereitgestellten Modell.
3. Aktivieren Sie in Tableau die Verbindung mit Analyse-Erweiterungen.
    - Wählen Sie in Tableau Desktop das Menü Hilfe > Einstellungen und Leistung > Verwalten der Verbindung mit Analyse-Erweiterungen....
    - Im Internet: Menü Analyse > Analyse-Erweiterungen > Explorer für benutzerdefinierte Funktionen
4. Geben Sie **Hostname** und **Port** ein.

Nachdem Sie eine Arbeitsmappe mit einer Datenverbindung und Analyse-Erweiterungen geöffnet haben, die mit einer aktiven TabPy-Instanz verbunden sind, können Sie den Custom Functions Explorer verwenden:

1. Öffnen Sie in einem Arbeitsblatt, das mit der Datenquelle verbunden ist, das Menü Analyse > Analytics Extension Custom Functions Explorer (im Web: Analyse > Analyse-Erweiterungen > Custom Functions Explorer...).
2. Treffen Sie Ihre Wahl und klicken Sie auf die Schaltfläche In Zwischenablage kopieren.

- In der Liste werden nur Modelle mit dem Parameter `is_public=True` angezeigt.Dieser Parameter ist standardmäßig „False“.Modelle mit `is_public=False` können weiterhin als Berechnungen zur Modellerweiterung verwendet werden, sie werden jedoch nicht im Custom Functions Explorer angezeigt.
- Wenn der Custom Functions Explorer leer ist oder ein bereitgestelltes Modell, das Sie verwenden möchten, fehlt, stellen Sie sicher, dass `is_public` für das bereitgestellte Modell auf „True“ gesetzt ist.Informationen dazu finden Sie in der [TabPy-Dokumentation auf GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function).
- Wenn ein bereitgestelltes Modell kein Schema hat, ist der Custom Functions Explorer weniger nützlich, verfügt aber immer noch über die Option **In Zwischenablage kopieren**.

4. Erstellen Sie eine neue Berechnung, und fügen Sie für die Funktion die in die Zwischenablage kopierte Syntax ein.
5. Ersetzen Sie alle **InputField**\-Platzhalter durch das Feld in Ihrer Datenquelle, das Sie im Modell verwenden möchten.
    - Beachten Sie, dass Sie wie bei allen Tabellenberechnungen die Eingabe aggregieren müssen.Bei Zeichenfolgen sind MIN, MAX und ATTR mögliche Aggregationen.

Einstein Discovery

Einstein Discovery ist ein leistungsstarkes Analysetool in Salesforce, das maschinelles Lernen nutzt, um Einblicke und Vorhersagen bereitzustellen.Einstein Discovery benötigt eine Einstein Analytics Plus-Lizenz, eine Tableau CRM Plus-Lizenz oder eine Einstein Predictions-Lizenz, die gegen Aufpreis erhältlich sind.Weitere Informationen dazu finden Sie im Abschnitt [Voraussetzungen für den Zugriff](https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_predictions.htm#Requirem).

Weitere Informationen zu Einstein Discovery finden Sie unter [Erste Schritte mit Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) und [Erklären, Vorhersagen und Handeln mit Einstein Discovery](https://help.tableau.com/current/pro/desktop/de-de/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) in der Salesforce-Hilfe.Sie können Ihr Wissen auch mit dem Trail [Einblicke in Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home) erweitern.

**Hinweis**: Einstein Discovery in Tableau wird von [salesforce.com](https://www.salesforce.com/) unterstützt.Schlagen Sie die geltenden Bedingungen in Ihrer Vereinbarung mit [salesforce.com](https://www.salesforce.com/) nach.

### Integrieren von Einstein Discovery-Modellen in Tableau

Wenn Tableau mit der Einstein Discovery-Analyse-Erweiterung verbunden ist, können Sie Vorhersagen direkt in berechnete Felder und Tableau-Tabellenerweiterungen einbetten.Verwenden Sie in Salesforce den Modell-Manager, um ein Tableau-Tabellenberechnungsskript automatisch zu generieren. Fügen Sie anschließend dieses Skript in ein berechnetes Feld für die Verwendung in einer Tableau-Arbeitsmappe ein.Das Skript zur Tabellenberechnung greift auf in Salesforce bereitgestellte Vorhersagemodelle zu, indem es die Vorhersage-ID aufruft und die für das Modell erforderlichen Daten übergibt.

**Hinweis** : Sie können optional zusätzliche Parameter in das Skript aufnehmen, das von Model Manager zur Verwendung mit Tabellenberechnungen oder Tableau-Tabellenerweiterungen generiert wurde.Weitere Informationen finden Sie unter [Hinzufügen optionaler Parameter zu dem von Model Manager generierten Skript](#OptionalParams) .

#### Einbetten einer Vorhersage in eine Berechnung

1. Öffnen Sie Ihr Einstein Discovery Salesforce-Konto, und navigieren Sie zum Modell-Manager.Wählen Sie ein Modell aus, das in Tableau integriert werden soll.Wählen Sie auf der Registerkarte Modell die Option Einstellungen bearbeiten > Tableau-Tabellenberechnung erstellen aus.
    
    ![Prognoseeinstellungen für ein Modell mit dem Namen „Maximize On Time Delivery" (Pünktliche Lieferung maximieren) mit einem erweiterten Kontextmenü, um die Option zum Erstellen einer Tableau-Tabellenberechnung anzuzeigen.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_calcscript_modelmgr.png)
    
    Der Modell-Manager generiert ein Skript, das die ID der Vorhersagedefinition enthält, die Sie verwenden möchten, die im Modell verwendeten Felder (Variablen) und die entsprechenden Quellfelder in Tableau.
    
    ![Ein Tableau-Tabellenberechnungsfenster mit einem Code-Snippet.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_calcscript.png)
2. Klicken Sie auf In Zwischenablage kopieren.
3. Wählen Sie in einer Tableau-Arbeitsmappe Analyse > Berechnetes Feld erstellen aus, und fügen Sie dann das generierte Skript in den Berechnungseditor ein.
    
    Ersetzen Sie die Feldnamen in jeder ATTR- oder SUM-Funktion durch den Namen des übereinstimmenden Felds in Ihren Tableau-Daten, und speichern Sie dann das berechnete Feld.
    
    ![Ein Code-Snippet mit einem Skript, mit dem ein Prognosemodell für pünktliche Lieferung definiert wird.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_calcfieldscript.png)
    
    Die Berechnung kann wie jede andere Tableau-Berechnung genutzt werden.Weitere Informationen finden Sie unter [SCRIPT-Funktionen für Ausdrücke](#SCRIPT).
    
    Wenn das Skript ausgeführt wird, sendet es eine Vorhersageanforderung (mit den Eingabedaten) an die Vorhersagedefinition in Salesforce.Einstein Discovery gibt die Ergebnisse an Tableau zurück, wo sie in Ihrem Arbeitsblatt oder Dashboard angezeigt werden.

#### Einbetten einer Vorhersage in eine Tableau-Tabellenerweiterung

Das von Model Manager generierte Skript kann auch zum Erstellen einer Tableau-Tabellenerweiterung verwendet werden.Um ein von Model Manager generiertes Skript für eine Tabellenerweiterung zu verwenden, entfernen Sie den SCRIPT\_REAL-Teil des Skripts und fügen Sie nur den Anforderungstext ein, der in den geschweiften Klammern enthalten ist.

#### Hinzufügen optionaler Parameter zu dem von Model Manager generierten Skript

Sie können optional zusätzliche Parameter in das von Model Manager generierte Skript aufnehmen.Diese Parameter sind völlig optional; Das Skript funktioniert mit oder ohne sie.Diese optionalen Parameter können entweder mit einem berechneten Feld oder mit einer Tabellenerweiterung verwendet werden.

<table style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 20%"><col style="width: 30%"><col style="width: 50%"></colgroup><thead><tr><th>Optionale Parameter</th><th><p>Syntax</p></th><th>Beschreibung</th></tr></thead><tbody><tr><td>maxMiddleValues</td><td><code>"maxMiddleValues": integer</code></td><td><p>Gibt die Anzahl der besten Prädiktoren an, die in der Antwort zurückgegeben werden sollen.</p><p>Auf eine ganze Zahl setzen.</p><p>Kann nur mit Regressions- und binären Klassifizierungsmodellen verwendet werden.</p></td></tr><tr><td>maxPrescriptions</td><td><code>"maxPrescriptions": integer</code></td><td><p>Gibt die maximale Anzahl von Verbesserungen an, die in der Antwort zurückgegeben werden sollen.</p><p>Auf eine ganze Zahl setzen.</p><p>Kann nur mit Regressions- und binären Klassifizierungsmodellen verwendet werden.</p></td></tr><tr><td>showMultiClassProbabilities</td><td><code>"showMultiClassProbabilities": boolean</code></td><td><p>Wählen Sie aus, ob die Wahrscheinlichkeiten für ein Klassifikationsmodell mit mehreren Klassen angezeigt werden sollen.</p><p>Auf "true" oder "false" setzen.</p><p>Kann nur mit Mehrklassen-Klassifizierungsmodellen verwendet werden.</p></td></tr></tbody></table>

Das folgende Beispielskript zeigt, wie Sie diese optionalen Parameter in einem Skript für ein berechnetes Feld verwenden können.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Beispiel für die SCRIPT\_REAL-Funktion mit Skript für das Einstein Discovery-Vorhersagemodell, das einer Tableau-Berechnung als Analyseerweiterung hinzugefügt wurde und die Verwendung optionaler Parameter zeigt](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_optionalparams.png)

Das nächste Beispiel zeigt die Verwendung dieses Skripts mit einer Tabellenerweiterung.Fügen Sie für eine Tabellenerweiterung nur das Skript in den geschweiften Klammern ein.Schließen Sie die SCRIPT\_REAL-Funktion und -Attribute nicht außerhalb der geschweiften Klammern ein.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Beispiel eines Skripts für das Einstein Discovery-Vorhersagemodell, das einer Tableau-Tabellenerweiterung hinzugefügt wurde und die Verwendung optionaler Parameter zeigt](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R ist eine Open-Source-Sprache zur Softwareprogrammierung und eine Softwareumgebung für statistische Berechnungen und Grafiken.

**Wichtig:** Ab Version 2026.3.0 werden neue Rserve-Verbindungen standardmäßig über HTTP anstatt TCP hergestellt.Sie können weiterhin Rserve-Verbindungen über TCP konfigurieren, und obwohl es derzeit keinen Veraltungstermin für TCP-Verbindungen gibt, _werden_ diese eines Tages veraltet sein.

Sobald TCP veraltet ist, erfordern alle Verbindungen zu Rserve HTTP.Wir empfehlen Ihnen, Ihre bestehenden Rserve-TCP-Verbindungen auf HTTP zu migrieren, bevor TCP veraltet ist.Wenn Sie dies jetzt tun, müssen Sie keine weiteren Änderungen vornehmen, sobald Rserve TCP vollständig veraltet ist.Einzelheiten über das Umstellen einer vorhandenen Rserve-Verbindung von TCP auf HTTP finden Sie unter „Migrieren von Rserve-Verbindungen von TCP zu HTTP“ in der [Tableau Cloud](https://help.tableau.com/current/online/de-de/rserve_tcp_to_http.htm)\- oder Tableau Server-Dokumentation ([Windows](https://help.tableau.com/current/server/de-de/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/rserve_tcp_to_http.htm)).

### Implementieren von Rserve-Verbindungen

Tableau Desktop kann über mit Klartext oder SSL verschlüsselten Datenverkehr eine Verbindung zu R herstellen.Anweisungen zu dem zu verwendenden Typ erhalten Sie von Ihrem Systemadministrator.

### Zwischenzertifikatskette der Analytics-Erweiterung für Rserve

**Hinweis:** Benutzer müssen nicht Tableau Server verwenden, um Tableau Desktop mit Rserve zu verbinden.

Sie müssen eine vollständige Zertifikatkette auf Tableau Desktop\-Computern (Windows und Mac) installieren, die eine Verbindung zu einer externen Rserve-Verbindung über Tableau Server herstellen. Diese Anforderung ist darauf zurückzuführen, wie Rserve den Handshake bei sicheren Verbindungen handhabt.

Das Importieren eines Stammzertifikats in Tableau Desktop reicht nicht aus – die gesamte Zertifikatkette muss auf den Clientrechner importiert werden.

## MATLAB

MATLAB ist eine komplexe Programmiersprache, die über die Analyse-Erweiterungs-API verbunden ist und mit der Sie rechenintensive Aufgaben schneller als mit herkömmlichen Programmiersprachen wie C, C++ und Fortran durchführen können.Für MATLAB gibt es viele Anwendungsbereiche. Dazu zählen Signal- und Bildverarbeitung, Kommunikationen, Kontrolldesign, Prüf- und Messverfahren, Finanzmodellierung und -analyse sowie Computerbiologie.Wenden Sie sich an den [MATLAB-Support](mailto:EISupport_Tableau@mathworks.com), um Informationen dahingehend zu erhalten, wie Sie Ihren MATLAB-Server konfigurieren müssen, damit er mit Tableau funktioniert.

Weitere Informationen zu den Möglichkeiten mit MATLAB in Tableau finden Sie unter [Einsetzen von MATLAB-Modellen und -Algorithmen in Tableau](https://www.tableau.com/de-de/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016).

## Freigeben einer Arbeitsmappe, die eine Analyse-Erweiterungsverbindung erfordert

Möglicherweise müssen Sie eine Arbeitsmappe mit Analyse-Erweiterungsfunktion an andere Benutzer senden, wenn diese andere Kopien von Tableau Desktop auf anderen Computern verwenden.Alternativ können die Benutzer eine Arbeitsmappe mit Analyse-Erweiterungsfunktion von Tableau Server herunterladen.Wenn Sie Ihre Arbeitsmappe für eine andere Personen freigeben, müssen diese auf ihren Computern Analyse-Erweiterungsverbindungen konfigurieren.

## Veröffentlichen einer Arbeitsmappe, die eine Analyse-Erweiterungsverbindung erfordert

- Informationen zu Tableau Server finden Sie unter „Konfigurieren einer Verbindung mit Analyse-Erweiterung“ ([Windows](https://help.tableau.com/current/server/de-de/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/config_r_tabpy.htm)).

Nach erfolgreicher Veröffentlichung müssen Sie auswählen, welche der konfigurierten Analyse-Erweiterungen mit der Arbeitsmappe verknüpft werden sollen.

![Eine Warnmeldung, die angezeigt wird, wenn für die Arbeitsmappe kein Connector ausgewählt wurde.](/tableau/current/de-de/pro/desktop/de-de/Img/R_extentions_IMG_2_500x430.png)

## Andere Artikel in diesem Abschnitt