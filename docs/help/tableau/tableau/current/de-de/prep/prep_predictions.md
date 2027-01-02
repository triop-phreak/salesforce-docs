---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f85fb6e9bcc1ecb8554217278ef619482dac708f0fb6af4bb9daac52b1734a1
title: Hinzufügen von Einstein Discovery-Prognosen zu Ihrem Schema
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_predictions.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0dcdc04fccc98cd0b5c447d84eb6309362d16421ce82f76670a3481b7bbc053
description: Add Einstein Discovery predictions to a Tableau Prep flow.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Einstein Discovery-Prognosen zu Ihrem Schema

_Wird in Tableau Prep Builder ab der Version 2021.1.3 sowie im Web in Tableau Server und Tableau Cloud ab der Version 2021.2.0 unterstützt._

Verwenden Sie Einstein Discovery-basierte Modelle, um Vorhersagen für die Daten in Ihrem Schema auszuwerten. Vorhersagen können Ihnen dabei helfen, fundiertere Entscheidungen zu treffen und Maßnahmen zur Verbesserung Ihrer Geschäftsergebnisse zu ergreifen.

Beim Anwenden dieser Modelle wird Ihrem Schema automatisch ein neues Feld für vorhergesagte Ergebnisse (in Form von Wahrscheinlichkeitspunkten oder geschätzten Durchschnittswerten) hinzugefügt. Sie können Ihren Schemadaten auch Top-Prädiktoren und Felder für Top-Verbesserungen hinzufügen, indem Sie diese Optionen beim Anwenden Ihres Modells auswählen. Die Top-Prädiktoren zeigen Faktoren an, die am stärksten zur Vorhersage beigetragen haben. Die Top-Verbesserungen zeigen vorgeschlagene Maßnahmen an, um das vorhergesagte Ergebnis zu verbessern.

Um etwa die Mitarbeiterbindung vorherzusagen, könnten Sie in Einstein Discovery ein Modell anhand historischer Daten (bei denen Sie das Ergebnis bereits kennen) erstellen, dieses Modell dann auf den Datensatz in Ihrem Schema anwenden und das vorhergesagte Ergebnis generieren. Vorhersageergebnisse werden auf Zeilenebene angewendet, um Ihnen die tiefreichende Analyse Ihrer Daten in Tableau zu ermöglichen.

Wenn Sie mehrere Modelle auf Ihren Datensatz anwenden müssen, können Sie mehrere Vorhersageschritte in Ihr Schema einbeziehen. Jeder Vorhersageschritt wendet ein einzelnes Vorhersagemodell auf das Schema an. Ab Version 2021.2 können Sie sich in einem einzigen Schema bei mehreren Einstein Discovery-Servern anmelden, um die benötigten Modelle auszuwählen. Frühere Versionen waren auf einen einzelnen Einstein Discovery-Server pro Schema beschränkt.

**Hinweis:** Zur Verwendung dieser Funktion benötigen Sie eine Salesforce-Lizenz sowie ein Benutzerkonto, das für den Zugriff auf Einstein Discovery konfiguriert ist. Weitere Informationen erhalten Sie unter [Voraussetzungen](#Prerequisites).

## Was ist Einstein Discovery?

Einstein Discovery erweitert Ihre Business Intelligence durch statistische Modellierung und überwachtes maschinelles Lernen, um Erkenntnisse zu Ihren Geschäftsdaten zu identifizieren, aufzudecken und zu visualisieren. Es durchforstet schnell Millionen von Datenreihen, um wichtige Korrelationen zu finden, Ergebnisse vorherzusagen und Wege zur Verbesserung dieser vorhergesagten Ergebnisse vorzuschlagen.

Weitere Informationen zu Einstein Discovery finden Sie unter [Erste Schritte mit Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) und [Erläutern, Vorhersagen und Handeln mit Einstein Discovery](https://help.tableau.com/current/prep/de-de/%3Chttp://Erl%C3%A4utern, Vorhersagen und Handeln mit Einstein Discovery>)in der Salesforce-Hilfe. Sie können Ihr Wissen auch über den [Gain Insight with Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) Trail in [Trailhead](https://trailhead.salesforce.com/de/home)erweitern.

**Hinweis**: Einstein Discovery in Tableau wird von [salesforce.com](https://www.salesforce.com/) unterstützt. Schlagen Sie die geltenden Bedingungen in Ihrer Vereinbarung mit [salesforce.com](https://www.salesforce.com/) nach.

## Voraussetzungen

Um Einstein Discovery-Vorhersagen in Ihrem Schema zu konfigurieren und zu verwenden, benötigen Sie bestimmte Lizenzen, Zugriffe und Berechtigungen in Salesforce und Tableau.

#### Salesforce-Anforderungen

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Anforderung</th><th class="table--plain" style="text-align: left;">Beschreibung</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Salesforce-Lizenz</b></p></td><td class="table--plain"><p>Eine der folgenden Lizenzen:</p><ul><li>Einstein Discovery in Tableau-Lizenz</li><li>Tableau CRM Plus-Lizenz</li><li>Einstein Predictions-Lizenz</li></ul><p>Diese Lizenzen sind gegen Aufpreis verfügbar.</p></td></tr><tr><td class="table--plain"><p><b>Salesforce-Benutzerkonto</b></p></td><td class="table--plain"><p>Ein Konto, das für den Zugriff auf Einstein Discovery konfiguriert ist.</p><p>Wenn Sie die Lizenz "Einstein Discovery in Tableau" verwenden, muss Ihrem Benutzerkonto die Systemberechtigung <b>Einstein Discovery-Empfehlungen über Verbindungs-API</b> zugewiesen sein.</p><p>Wenn Sie die Tableau CRM Plus-Lizenz oder die Einstein Predictions-Lizenz verwenden:</p><ul><li>Um Vorhersagen über bereits bereitgestellte Einstein Discovery-Modelle zu erhalten, muss dem Konto die Systemberechtigung <b>View Einstein Discovery Recommendations</b> zugewiesen sein.</li><li>Zum Erstellen, Bereitstellen und Verwalten von Vorhersagen in Einstein Discovery muss dem Konto die Funktion <b>Einstein Discovery-Berechtigung verwalten</b> zugewiesen sein.</li></ul><p>Informationen über das Konfigurieren von Benutzerkonten finden Sie unter <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Link zum Einrichten der Einstein Discovery-Hilfe in der Salesforce-Hilfe." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Einrichten von Einstein Discovery</a> in der Salesforce-Hilfe.</p></td></tr><tr><td class="table--plain"><p><b>Administratoreinstellungen</b></p></td><td class="table--plain"><p>Salesforce-Administratoren müssen:</p><ul><li><b>Tableau Prep-Erweiterungen</b>: Konfigurieren Sie Salesforce, um <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">eine externe Client-App zu erstellen</a> (empfohlen), oder <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">erstellen Sie eine verbundene App</a> (veraltet) für Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">allgemein</a>). Nur für Tableau Server erforderlich.</li></ul></td></tr></tbody></table>

#### Anforderungen für Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Anforderung</th><th class="table--plain" style="text-align: left;">Beschreibung</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Tableau Prep-Lizenz und -Berechtigungen</b></p></td><td class="table--plain"><p>Creator-Lizenz.</p><p>Als Creator müssen Sie sich beim Salesforce-Organisationskonto anmelden können, um 
auf Vorhersagedefinitionen zugreifen und Ihrem Schema Modelle hinzufügen zu können.</p></td></tr><tr><td class="table--plain"><p><b>Tableau-Benutzerkonto</b></p></td><td class="table--plain"><p>In Tableau Server und Tableau Cloud, Version 2021.2 und höher, können Benutzer Salesforce-Benutzerkontoanmeldeinformationen zusammen mit ihrem Tableau-Benutzerkonto speichern.</p><p>Weitere Informationen zum Herstellen einer Verbindung zu Salesforce-Daten finden Sie unter <a href="https://help.tableau.com/current/prep/de-de/prep_connect.htm#salesforce_data" class="xref">Herstellen einer Verbindung zu Salesforce-Daten</a>.</p></td></tr><tr><td class="table--plain"><b>Administratoreinstellungen</b></td><td class="table--plain"><p>Tableau Server-Administratoren müssen Tableau Server für die Integration mit Einstein Discovery für Tableau Prep konfigurieren. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions" target="_blank">Konfigurieren der Einstein Discovery-Integration</a> in der Tableau Server-Hilfe.</p></td></tr></tbody></table>

## Ihrem Schema Vorhersagedaten hinzufügen

**Hinweis**: In Version 2021.1.4 und früher können Schemata, die Vorhersageschritte enthalten, nur manuell in Tableau Prep Builder ausgeführt werden.

Um Einstein Discovery-Vorhersagen auf Ihr Schema anzuwenden, benötigen Sie:

- Zugriff auf eine Salesforce-Organisation.
- Zugriff auf Tableau Prep Builder, Version 2021.1.3 oder höher.
- Zugriff auf Tableau Cloud oder Tableau Server, Version 2021.2 oder höher und eingerichtet für Einstein Discovery-Vorhersagen, wenn Sie Schemata im Web erstellen oder ausführen.
- Einstein Discovery-Vorhersagemodelle, die in Salesforce bereitgestellt werden.
- Quelldaten in Tableau Prep mit Feldern, die den für das Einstein Discovery-Vorhersagemodell erforderlichen Modellfeldern entsprechen.

1. Öffnen Sie Tableau Prep und stellen Sie eine Verbindung zu einer Datenquelle her.
2. Wenden Sie alle Reinigungsvorgänge nach Bedarf an.
3. Klicken Sie auf das Pluszeichen ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png) und wählen Sie im Menü Hinzufügen die Option Vorhersage aus.
    
    ![Ein Tableau Prep-Flusslinienmenü ist geöffnet und die Option „Vorhersage“ ist ausgewählt.](/tableau/current/de-de/prep/de-de/Img/prep_predictions_menu.png)
4. Führen Sie im Bereich Vorhersage auf der Registerkarte Einstellungen je nach Version einen der folgenden Schritte aus:
    
    - **Version 2021.2 und höher**: Stellen Sie im Dropdown-Menü Verbindung eine Verbindung zu Ihrem Salesforce-Server her oder wählen Sie Ihren Salesforce-Server aus der Liste aus, wenn Sie bereits eine Verbindung hergestellt haben.
        
        ![Die Registerkarte „Einstellungen“ ist ausgewählt und das Menü „Verbindung“ ist geöffnet. Salesforce ist ausgewählt.](/tableau/current/de-de/prep/de-de/Img/Prep_predictions_select_connection.png)
    - **Version 2021.1.4 und früher**: Klicken Sie auf Mit Einstein Discovery verbinden.
        
        ![Sie werden in einer Fehlermeldung aufgefordert, die Salesforce-Anmeldeinformationen einzugeben, um eine Verbindung mit Einstein Discovery herzustellen.](/tableau/current/de-de/prep/de-de/Img/prep_predictions_signin.png)
    
    Wenn Sie zum ersten Mal eine Verbindung herstellen, wird eine Webseite geöffnet, auf der Sie aufgefordert werden, sich mit Ihren Salesforce-Anmeldeinformationen bei Ihrem Salesforce-Konto anzumelden. Nach der Anmeldung wird eine Webseite geöffnet, auf der Sie gefragt werden, ob Sie Tableau den Zugriff auf Ihre Salesforce-Daten erlauben möchten. Um fortzufahren, klicken Sie auf **Erlauben**, und schließen Sie dann die resultierende Registerkarte in Ihrem Browser.
5. Klicken Sie auf Vorhersagedefinition auswählen. Dies öffnet die Liste der bereitgestellten Modelle geöffnet, auf die Sie Zugriff haben. Die Modelle werden in Salesforce mit Einstein Discovery erstellt und bereitgestellt. Weitere Informationen zu Vorhersagemodellen finden Sie unter [Über Modelle](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) in der Salesforce-Hilfe.
    
    ![Der Vorhersagebildschirm ist auf die Registerkarte „Einstellungen“ eingestellt. Die Schaltfläche „Vorhersagedefinition auswählen“ ist ausgewählt.](/tableau/current/de-de/prep/de-de/Img/prep_predictions_definition1.png)
6. Wählen Sie im Dialogfeld Vorhersagedefinitionendie Vorhersagedefinition aus, die Ihrem Datensatz zugeordnet ist. Um vorhergesagte Ergebnisse mithilfe Ihrer Schemadaten zu generieren, müssen alle Felder im Modell einem entsprechenden Schemafeld zugeordnet werden.
    
    ![Im Dialogfeld „Vorhersagedefinitionen“ wird eine Tabelle mit Definitionen angezeigt. Die Vorhersage der Mitarbeiterbindung ist ausgewählt.](/tableau/current/de-de/prep/de-de/Img/prep_predictions_definition2.png)
7. Wählen Sie im Abschnitt Optionen bis zu 3 Top-Prädiktoren und Verbesserungen aus, die in Ihre Schemadaten aufgenommen werden sollen. Dies sind zusätzliche Daten, die Sie Ihrem Schema hinzufügen können.
    
    - Die Top-Prädiktoren geben an, welche Faktoren am meisten zum vorhergesagten Ergebnis beigetragen haben.
    - Die Top-Verbesserungen schlagen Maßnahmen vor, um das vorhergesagte Ergebnis zu verbessern.
    
    ![Auf der Registerkarte „Einstellungen“ sind unter der Überschrift „Optionen“ die Kontrollkästchen für Top-Prädiktoren und Top-Verbesserungen aktiviert.](/tableau/current/de-de/prep/de-de/Img/prep_predictions_options.png)
8. Ordnen Sie Ihre Schemafelder im Abschnitt Felder zuordnen den Modellfeldern zu.
    
    - Alle Modellfelder müssen einem entsprechenden Schemafeld zugeordnet werden.
    - Feldnamen, die genau übereinstimmen, werden einander automatisch zugeordnet.
    - Dasselbe Schemafeld kann nicht mehreren Modellfeldern zugeordnet werden.
    - Die Datentypen von Modell- und Schemafeld müssen übereinstimmen.
        
        Ist das Schemafeld einem anderen Datentyp zugewiesen, so müssen Sie es so ändern, dass es dem dem Modellfeld zugewiesenen Datentyp entspricht.
        
        Um den Datentyp zu ändern, klicken Sie im Abschnitt Felder zuordnen einfach auf den Datentyp für das Schemafeld, und wählen Sie dann den neuen Datentyp im Menü aus. Anschließend können Sie den Datentyp in einem nachfolgenden Reinigungsschritt auf den vorherigen Wert zurücksetzen.
        
        Weitere Informationen zum Ändern von Datentypen finden Sie unter [Überprüfen der Ihren Daten zugeordneten Datentypen](https://help.tableau.com/current/prep/de-de/prep_explore.htm#reviewdatatypes).
    
    ![Optionen für Kartenfelder, einschließlich Dimensionen und Kennzahlen.](/tableau/current/de-de/prep/de-de/Img/prep_predictions_map_fields.png)
9. Um Ihre Einstellungen anzuwenden und das Modell auf Ihre Daten anzuwenden, klicken Sie auf Übernehmen. Die Vorhersageergebnisse werden im Profilbereich und im Datenraster angezeigt.
    
    Wenn Sie Einstellungen ändern, können Sie erneut auf Übernehmenklicken, um das Modell mit den Änderungen erneut auszuführen. Wenn Sie den Vorhersageschritt verlassen, bevor Sie auf Übernehmen klicken, wird das Modell nicht ausgeführt, und Ihre Änderungen gehen verloren.
    
    ![Das Tableau Prep Builder-Schema zeigt eine im Schema hinzugefügte Vorhersage.](/tableau/current/de-de/prep/de-de/Img/prep_predictions_results.png)

### Überprüfung Ihrer Ergebnisse

Nachdem Sie das Vorhersagemodell auf Ihre Schemadaten angewendet haben, können Sie Ihre Schemaausgabe generieren und die neue Datenquelle verwenden, um die vorhergesagten Ergebnisse in Tableau auf Zeilenebene auszuwerten. Zum besseren Verständnis der Ergebnisse des Vorhersagemodells sehen wir uns ein Beispiel an.

In diesem Thema haben wir das Modell zur Vorhersage der Mitarbeiterbindung auf unsere Mitarbeiterdaten in Tableau Prep angewendet, um einen Wahrscheinlichkeitswert zu erhalten, ob ein Mitarbeiter im Unternehmen bleiben wird.

Dies lieferte uns folgende Ergebnisse:

![Eine Tabelle mit einem ausgewählten Feld in der Spalte „Mitarbeiter-ID“.](/tableau/current/de-de/prep/de-de/Img/prep_predictions_results2.png)

Sehen wir uns an, was uns diese Ergebnisse für Mitarbeiter 2 sagen:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Frage</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vorhersage</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Wo ist das?</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wie wahrscheinlich ist es, dass dieser Mitarbeiter bleibt?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Einstein Discovery prognostiziert, dass der Mitarbeiter mit einer Wahrscheinlichkeit von 81,38&nbsp;% bleibt.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vorhersagefeld</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Welche Faktoren wirken sich auf dieses Ergebnis aus?</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Die Jahre mit dem aktuellen Manager verringern die Wahrscheinlichkeit, dass dieser Mitarbeiter bleibt um 2,2&nbsp;%.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Prädiktor 1 Feld (Top-Prädiktor)</p><p>Prädiktor 1 Auswirkung 
(prozentuale Auswirkung des Top-Prädiktors)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Wodurch ließe sich dieses vorhergesagte Ergebnis verbessern?</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Die Erhöhung des monatlichen Satzes des Mitarbeiters zwischen 4923 und 5725 erhöht die Wahrscheinlichkeit, dass der Mitarbeiter bleibt, um 3,86&nbsp;%.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Verbesserung 1 Feld (Top-Verbesserung)</p><p>Verbesserung 1 Auswirkung (prozentuale Auswirkung der vorgeschlagenen Änderung)</p></td></tr></tbody></table>