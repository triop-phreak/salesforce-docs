---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f108949351c0554c16770339d6f2563b59194492ce0de01a288299327f018de4
title: Untersuchen Ihrer Daten mit Tableau Agent
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/de-de/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 419753e4731a2e746f63d49e51eba769e285a0725376b8147716c132b571e9b5
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Untersuchen Ihrer Daten mit Tableau Agent

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Tableau Agent ist eine generative KI-Funktion, die Ihnen hilft, Ihre Daten zu erkunden, Visualisierungen zu erstellen und mithilfe eines Konversationsassistenten Erkenntnisse zu gewinnen.Stellen Sie eine Verbindung zu einer Arbeitsmappe oder Datenquelle her, und führen Sie mithilfe natürlicher Sprache eine visuelle Analyse durch.Verwenden Sie Tableau Agent und die Tableau-Benutzeroberfläche zusammen, um schneller Erkenntnisse zu gewinnen.Mit Tableau Agent gehört das Starren auf eine leere Arbeitsfläche der Vergangenheit an.

In der Tableau-Authoring-Umgebung können Sie den Konversationsbereich von Tableau Agent in einem Arbeitsblatt öffnen.Tableau Agent kann bei Aufgaben wie diesen helfen:

- **Starten Ihrer Analyse**: Tableau Agent kann auf Grundlage Ihrer Daten analytische Fragen vorschlagen.
- **Erstellen einer Visualisierung**: „Wie viele Actionfilme hat jeder Regisseur produziert?“
- **Wählen Sie den besten Diagrammtyp für eine Analyse**: „Zeige mir die Verteilung der Noten der Schüler“
- **Durchführen einer Zeitreihenanalyse**: „In welchem Monat gab es im Vergleich zum Vormonat den größten Zuwachs bei der Spenderzahl?“
- **Erstellen berechneter Felder**: „Erstellen Sie ein Feld, das die Differenz zwischen den Daten für die Eröffnung und Schließung eines Falls berechnet und auf Wochen aufrundet.“
- **Berechnungen erklären**: „Erläutern Sie die Berechnung der „Tage bis zur tatsächlichen Lieferung““
- **Filtern und Sortieren von Daten**: „Berücksichtige nur Salzwasser und zeige mir die Fische mit den kleinsten Aquarien“

Tableau Agent erstellt Visualisierungen auf Basis Ihrer Daten, genau wie Zeig mir in Tableau.Zu den Diagrammtypen, die Tableau Agent derzeit unterstützt, gehören:

- Text
- Heatmap
- Balken
- Gestapelte Bar
- Linie
- Doppelleitung
- Bereich
- Gantt
- Box-Plot
- Streudiagramm
- Histogramm
- Symbolkarte
- Gefüllte Karte
- Baumkarte
- Kreisdiagramm
- Bullet
- Blase

Weitere Informationen zu Tableau-Diagrammtypen finden Sie unter [Wählen des richtigen Diagrammtyps für Ihre Daten](https://help.tableau.com/current/pro/desktop/de-de/what_chart_example.htm).

**Hinweis**: Um diese Funktion zu verwenden, müssen Sie bei einer Tableau Cloud-Site angemeldet sein, die über Tableau+ verfügt, und in Ihren Site-Einstellungen muss KI in Tableau aktiviert sein.Wenn Sie nicht über Tableau+ verfügen, aber die Funktionen von Tableau Agent ausprobieren möchten, können Sie sich für eine kostenlose Testversion von Tableau Cloud anmelden, die mittlerweile auch Tableau Agent-Funktionen umfasst.Um Ihre Testversion zu starten, füllen Sie dieses [Formular](https://www.tableau.com/de-de/products/trial) aus, oder wenden Sie sich an Ihren Kundenbetreuer.Mehr Informationen über die kostenlose Testversion oder die Konfiguration von KI in Tableau finden Sie unter [Aktivieren der KI in Tableau für Ihre Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).  
  
Seit Version 2025.3 können Sie Tableau Agent auch verwenden, wenn Sie bei einer Tableau Server-Site mit aktivierter KI in Tableau angemeldet sind.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).  

## Tableau Agent und Vertrauen

Tableau Agent basiert auf der [Einstein-Vertrauensebene](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust_layer.htm) und übernimmt von ihr alle Sicherheits-, Governance- und Vertrauensfunktionen.Wenn Sie mit Tableau Agent interagieren, werden weder Ihre Daten noch Ihre Konversationen, die an das Large Language Model (LLM) gesendet werden, im LLM gespeichert und es werden niemals Kundendaten zum Trainieren des Modells verwendet.

Tableau Agent funktioniert nur mit den Datenquellen, mit denen Ihre Arbeitsmappe verbunden ist.Es sind keine anderen Tableau-Datenquellen bekannt, daher kann es weder relevante Inhalte vorschlagen noch Fragen zur Datenherkunft oder allgemeine Wissensfragen beantworten.Benutzerdefinierte Richtlinien für die Sicherheit auf Zeilen- und Spaltenebene werden eingehalten.Die Daten, auf die ein Benutzer bei der Verwendung von Tableau Agent Zugriff hat, entsprechen allen von Ihnen eingerichteten Sicherheitsrichtlinien auf Zeilen- oder Spaltenebene.

Wenn Sie Tableau Agent zum ersten Mal öffnen, indiziert es Ihre Daten, um den Kontext zu verstehen.Dies hilft Tableau Agent dabei, relevante Ergebnisse basierend auf Ihren Fragen und Ihrer Datenquelle zurückzugeben.Zu den indizierten Informationen gehören Feldmetadaten, wie beispielsweise Feldbeschriftungen, Feldbeschreibungen aus Kommentaren (die ersten 150 Zeichen) in Tableau Desktop oder aus Tableau Catalog, Datenrollen und Datentypen.Außerdem werden bis zu 1.000 eindeutige Feldwerte erfasst, wenn der Datentyp eine Zeichenfolge (Text) ist.

Tableau Agent verwendet die Feldbeschriftung oder den Alias, aber nicht den ursprünglichen Feldnamen.Wenn Sie beispielsweise „Host“ in „Eigentümer“ umbenennen, erkennt Tableau Agent zwar „Eigentümer“, aber möglicherweise nicht „Host“.Oder wenn Sie [einen Alias](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties_aliases_ex1editing.htm) wie „Breakout“ für „SessionType1“ erstellen, erkennt Tableau Agent „Breakout“, aber nicht „SessionType“.Tableau Agent kann Feldbeschreibungen indizieren, die als Kommentare enthalten sind.Einzelheiten zum Hinzufügen von Kommentaren finden Sie unter [Hinzufügen von standardmäßigen Kommentaren für spezifische Felder](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields).

Mit der Einstein-Vertrauensebene können personenbezogene Daten (PII) mithilfe von musterbasierter Datenmaskierung maskiert werden, bevor sie an das LLM gesendet werden.PII werden mithilfe von Methoden des maschinellen Lernens und Mustervergleichs in Prompts durch generische Token ersetzt und dann in der Antwort mit den Originalwerten demaskiert.Weitere Informationen darüber, wie Datenmaskierung konfiguriert wird, finden Sie in der Salesforce-Hilfe unter [Auswählen der zu maskierenden Daten](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) oder [Maskierung von Daten für große Sprachmodelle](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5).

Als zusätzliche Schutzebene garantiert die Einstein-Vertrauensebene, dass das LLM sowohl die Eingabeaufforderung als auch die Antwort vergisst, nachdem die Eingabeaufforderung und die Antwort vom LLM verarbeitet wurden.

Wenn Sie Tableau Agent in Tableau Server (Version 2025.3 und höher) verwenden, wird die Einstein-Vertrauensebene nicht verwendet. Stattdessen stellen Sie eine direkte Verbindung zu Ihrem LLM-Anbieter (Large Language Model) her.Weitere Informationen finden Sie unter [KI in Tableau und Vertrauen](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm).

## Aspekte bei der Abrechnung für Tableau Agent

**Hinweis**: Ab Oktober 2025 verbraucht KI in Tableau keine Einstein-Request-Credits mehr für die KI-Nutzung.Andere Dienste (wie beispielsweise Data 360-Dienste) können weiterhin andere Arten von Guthaben verbrauchen.Zu Data 360-Guthaben gehören Datendienst- und Flex-Guthaben.Die Art und Anzahl der verbrauchten Guthaben variiert je nach dem Guthabenmodell, das Sie für Ihre Salesforce-Organisation ausgewählt haben.Weitere Informationen finden Sie unter [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) (Häufig gestellte Fragen zu Einstein Request und Neuigkeiten bei flexiblen Guthabenkarten) sowie unter [Überlegungen zur Abrechnung für Audit und Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) im Salesforce Help Center.

Wenn Sie bei einer Verbindung mit Tableau Cloud generative KI-Features verwenden, können dadurch Data 360-Guthaben verbraucht werden, falls Sie das Feature für Einstein-Datenerfassung und -speicherung („Audit-Trail“) im Rahmen Ihrer Einrichtung für KI in Tableau verwenden.Weitere Informationen finden Sie unter [Nutzung von KI in Tableau](https://help.tableau.com/current/tableau/de-de/tableau_gai_usage.htm).

Sie können Ihren Verbrauch von Credits in Ihrer Salesforce-Organisation mithilfe vorgefertigter Dashboards und der digitalen Geldbörse anzeigen, oder Sie stellen in Tableau eine Verbindung zu Ihren Data 360-Daten her und erstellen Visualisierungen, die die Daten aus den Tabellen der digitalen geldbörse verwenden. Weitere Informationen finden Sie unter [Anzeigen des Verbrauchs von Credits](https://help.tableau.com/current/tableau/de-de/tableau_gai_usage_view.htm).

## Erste Schritte mit Tableau Agent

**Hinweis**: Tableau Agent wird nicht unterstützt, wenn Sie eine Salesforce-Government Cloud-Organisation verwenden.

Tableau Agent ist über einen Konversationsbereich in der Webdokumenterstellungs-Umgebung verfügbar, wenn KI in Tableau für Ihre Site aktiviert ist.In Tableau Cloud können Sie wählen, ob Sie es für eine einzelne Benutzergruppe oder für alle Benutzer Ihrer Site aktivieren möchten.Weitere Informationen finden Sie unter [Konfigurieren der KI in Tableau](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Verwenden Sie Tableau Agent in:

- Tableau Cloud (erfordert Tableau+)
- Tableau Server (Version 2025.3 und höher)
- Tableau Desktop (Version 2025.1 und höher), wenn Sie bei einer Tableau Cloud- oder Tableau Server-Site mit aktivierter KI in Tableau für die Webdokumenterstellung angemeldet sind

Sie müssen außerdem über die Site-Rolle „Creator“ oder „Explorer“ verfügen, um diese Funktion nutzen zu können.

Tableau Agent ist jetzt auch für Dashboards verfügbar.Diese Funktion ermöglicht Tableau Agent Folgendes:

- Aus Ihren Dashboards schnell eine Zusammenfassung erstellen, um zu erklären, worum es in dem Dashboard geht
- Generieren von Erkenntnissen aus Diagrammen im Dashboard
- Genaues Analysieren Ihrer Daten, indem Sie Fragen in natürlicher Sprache stellen
    
    Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/de-de/dashboard_narratives_overview.htm).

Seit Version 2025.1 unterstützt Tableau Agent Englisch (en\_US) und eine Teilmenge anderer Sprachen.Wenn Ihre Cloud-Site, Server-Site oder Tableau Desktop\-Anwendung auf eine nicht unterstützte Sprache eingestellt ist, erfolgen die Antworten von Tableau Agent auf Englisch (en\_US).Weitere Informationen zu unterstützten Sprachen finden Sie unter [Von KI in Tableau unterstützte Sprachen und Gebietsschemata](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm#supported_Language).

Beginnen Sie mit der Erstellung einer neuen Arbeitsmappe oder dem Öffnen einer vorhandenen.Bei neuen Arbeitsmappen stellen Sie zunächst eine Verbindung zu Ihren Daten her.Für schnellere Ergebnisse empfehlen wir die Verwendung von Tableau Agent mit Extrakten.Sie können Tableau Agent jedoch auch mit Live-Datenbankverbindungen und hochgeladenen Dateien mit den folgenden Dateitypen verwenden:

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent unterstützt keine Cubes.Wenn Sie die Datenverschmelzung verwenden, kann Tableau Agent außerdem nur mit der primären Datenquelle verwendet werden.

### Starten von Tableau Agent

Gehen Sie wie folgt vor, um den Konversationsbereich von Tableau Agent zu öffnen:

1. Wählen Sie das Tableau Agent-Symbol in der Symbolleiste neben Zeig mir.
    
    ![Ein leeres Tableau-Arbeitsblatt mit hervorgehobener Tableau Agent-Schaltfläche](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_icon_webauth.png)
2. Wenn der Bereich geöffnet wird, wählen Sie OK aus, um den Haftungsausschluss zu akzeptieren und mit der Verwendung von Tableau Agent zu beginnen.
    
    ![Ein leeres Arbeitsblatt mit geöffnetem Tableau Agent-Konversationsbereich, der einen Haftungsausschlusstext und eine Schaltfläche „Verstanden“ anzeigt.](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_gotit.png)

### Erstellen und Ändern einer Visualisierung

Tableau Agent ist kein Chatbot für offene Konversationen.Es kann nur innerhalb Ihres Datensatzes arbeiten und einen bestimmten Satz von Aktionen rund um die Analyse und Visualisierungserstellung ausführen.Um Ihre Daten zu verstehen, beginnt Tableau Agent mit der Indizierung des Datensatzes, mit dem Sie verbunden sind.Wenn Sie mit mehr als einem Datensatz verbunden sind, verwendet es den ausgewählten Datensatz, der im Datenbereich angezeigt wird.Tableau Agent verwendet in einer Datenverschmelzung nur die primäre Datenquelle.

**Hinweis**: Wenn Sie zu einer anderen Datenquelle wechseln, während Tableau Agent Ihre Anfrage verarbeitet, kann dies zu einem Fehler führen.Warten Sie, bis Tableau Agent antwortet, bevor Sie die Datenquelle ändern, und stellen Sie dann mit der anderen Datenquelle eine neue Anfrage.

Bei der Indizierung werden die Feldnamen und Datentypen (z. B. Datums-, Text- oder Zahlenfelder) gescannt und 1.000 eindeutige Feldwerte erfasst, um einen Eindruck davon zu bekommen, welche Art von Daten in diesem Feld enthalten ist.Eine Neuindizierung erfolgt regelmäßig, wenn eine Änderung vorgenommen wird, beispielsweise die Umbenennung eines Felds oder die Erstellung eines neuen berechneten Felds.

Nach der Indizierung schlägt Tableau Agent einige Fragen zu Ihren Daten vor, um Ihnen den Einstieg zu erleichtern. Alternativ können Sie Ihre eigenen Fragen in das Textfeld eingeben und dabei in natürlicher Sprache beschreiben, was Sie wissen möchten.

![Ein Arbeitsblatt mit einer von Tableau Agent erstellten Visualisierung.Der Konversationsbereich ist geöffnet und zeigt hervorgehobene Fragen.](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_web_auth_questions.png)

Nachdem Tableau Agent die Visualisierung erstellt hat, können Sie damit interagieren und sie verändern, genauso als ob ein Analyst eine Visualisierung erstellt und mit Ihnen geteilt hätte.Stellen Sie mit Tableau Agent weitere Fragen, um Ihre Anfrage zu iterieren und Ihre Daten weiter zu untersuchen, verwenden Sie Vorschläge, um sich mehr Ideen zu möglichen Fragen geben zu lassen, oder übernehmen Sie die Kontrolle, indem Sie die Analyse selbst in der Tableau-Benutzeroberfläche fortsetzen.

Wenn die von Tableau Agent erstellte Visualisierung nicht Ihren Erwartungen entspricht, können Sie entweder zusätzliche Informationen in das Textfeld eingeben oder die Schaltfläche Mit Tableau Agent wiederholen![Schaltfläche mit gebogenem Pfeil zum erneuten Generieren vorgeschlagener Fragen](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_retry_button.png) anklicken. Tableau Agent fragt das LLM dann erneut ab und liefert eine neue Antwort auf Ihre Anfrage.

### Verwenden von Vorschlägen, um Ihre Analyse zu beschleunigen

Egal, ob Ihr Arbeitsbereich noch leer ist oder Sie Ihre Analyse vertiefen möchten, kann Ihnen Tableau Agent helfen, indem es Fragen vorschlägt, mit denen Sie Daten detaillierter analysieren können.Bevor Sie beginnen, wählen Sie die Schaltfläche Vorschläge aus. Tableau Agent erstellt daraufhin drei Fragen, die Sie basierend auf Ihrer Datenquelle stellen können.Um weitere Fragen anzuzeigen, wählen Sie Mit Tableau Agent wiederholen![Schaltfläche mit gebogenem Pfeil zum erneuten Generieren vorgeschlagener Fragen](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_retry_button.png) .

Wählen Sie eine Frage aus. Tableau Agent erstellt daraufhin die entsprechende Visualisierung für Sie.

![Eine leere Arbeitsfläche mit dem geöffneten Tableau Agent-Bereich, in dem die Schaltfläche „Vorschläge“ zu sehen ist.](/tableau/current/de-de/online/de-de/Img/tab_gai_blank_slate.png)

Sie können die Vorschläge auch nutzen, um eine tiefer gehende Analyse vorzunehmen, während Sie mit den von Tableau Agent erstellten Visualisierungen interagieren.

Wenn Sie Tableau Agent zum Erstellen oder Ändern einer Berechnung verwenden und die Berechnung akzeptieren, bietet Tableau Agent ab Version 2025.1 außerdem Vorschläge dazu, wie Sie die Berechnung in Ihrer Analyse verwenden können.

Wählen Sie unten in der Bestätigungsantwort von Tableau Agent die Schaltfläche Vorschläge aus. Tableau Agent schlägt daraufhin einige Aktionen vor, mit denen Sie möglicherweise weitere Erkenntnisse zu Ihren Daten gewinnen können.Dabei verwandelt sich die Schaltfläche Vorschläge in die Schaltfläche Neu erstellen, damit Sie einen Schritt zurückgehen und bei Bedarf die vorherige Visualisierung neu erstellen können.

Wählen Sie einfach eine Option aus, um die vorgeschlagene Aktion auf Ihre Visualisierung anzuwenden. Wenn Ihnen diese Vorschläge nicht gefallen, wählen Sie einfach Mit Tableau Agent wiederholen![Schaltfläche mit gebogenem Pfeil zum erneuten Generieren vorgeschlagener Fragen](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_retry_button.png), damit Ihnen weitere Optionen angezeigt werden.

![Eine Visualisierung mit geöffnetem Tableau Agent-Bereich, in dem Vorschläge für die nächsten Analyseschritte anzeigt werden.](/tableau/current/de-de/online/de-de/Img/tab_gai_viz_suggestions.png)

### Erstellen von Berechnungen

Das Erstellen von Berechnungen in Tableau kann manchmal schwierig sein.Wenn Sie mit Tableau noch nicht vertraut sind, kennen Sie möglicherweise die richtige Syntax nicht oder wissen nicht, wie Sie Ihre Berechnung ordnungsgemäß formatieren.Tableau Agent kann Ihnen die schwere Arbeit abnehmen, sodass Sie im Fluss Ihrer Analyse bleiben.

Bitten Sie Tableau Agent einfach, Ihnen bei der Erstellung einer Berechnung zu helfen, indem Sie in natürlicher Sprache beschreiben, was Sie tun möchten. Tableau Agent tut dann Folgendes:

- Öffnet den Berechnungseditor
- Fügt die vorgeschlagene Syntax hinzu
- Benennt die Berechnung
- Bietet im Tableau Agent-Bereich eine Erklärung der Berechnung, die Ihnen dabei hilft, die Genauigkeit zu beurteilen und Ihre Kenntnisse zu vertiefen

Überprüfen Sie die Berechnung, bearbeiten Sie sie bei Bedarf und akzeptieren Sie sie.Tableau Agent fügt das neue berechnete Feld zum Datenbereich hinzu und es ist bereit zur Verwendung in Ihrer Analyse.

Es gibt zwei Möglichkeiten, um Hilfe bei Berechnungen anzufordern:

1. **Im Konversationsbereich**: Bitten Sie Tableau Agent, im Rahmen Ihres Gesprächsverlaufs Berechnungen für Sie zu erstellen.Beschreiben Sie Ihre Berechnung einfach in natürlicher Sprache, und Tableau Agent erledigt den Rest.
    
    ![Ein Arbeitsblatt mit einem Balkendiagramm und dem geöffneten Dialogfeld des Berechnungseditors, das eine von Tableau Agent erstellte Berechnung zeigt.](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_calc.png)
2. **Im Berechnungseditor**: Öffnen Sie den Berechnungseditor und wählen Sie das Tableau Agent\-Symbol ![Tableau Agent-Symbol](/tableau/current/de-de/online/de-de/Img/tab_gai_desktop_agent_icon.png) aus.Dadurch wird der Konversationsbereich geöffnet, sofern er nicht bereits geöffnet ist.Wenn der Konversationsbereich geöffnet ist, geben Sie einfach Ihre Berechnungsbeschreibung in das Textfeld ein, und Tableau Agent fügt die vorgeschlagene Syntax direkt in den geöffneten Berechnungseditor ein.
    
    ![Der Dialog „Berechnungseditor“ mit hervorgehobenem Einstein-Symbol](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_calc_editor.png)

#### Tipps zum Erstellen von Berechnungen

Um optimale Ergebnisse zu erzielen, wenn Sie Tableau Agent um Hilfe bei der Erstellung einer Berechnung bitten, seien Sie konkret.Wenn Ihr Ziel darin besteht, dass Tableau Agent eine Berechnung für Sie schreibt, verwenden Sie diese spezifische Sprache.Beispielsweise „Erstelle eine Berechnung…“, „Schreibe eine Berechnung…“, „Erstelle ein berechnetes Feld…“ oder einfach nur „Berechne…“

Wichtig ist auch, zu allgemeine Formulierungen zu vermeiden.Sagen Sie beispielsweise statt „Identifiziere meine profitabelsten Produkte“ lieber „Berechne die Gewinnquote nach Produktnamen“.

Auf diese Weise versteht Tableau Agent sowohl Ihre Absicht (eine Berechnung zu erstellen) als auch, was Sie mit den Feldern meinen, die Sie berechnen lassen möchten.

#### Beschreibung von Berechnungen

Zu verstehen, was eine Berechnung bewirkt, ist genauso wichtig wie die Berechnung selbst zu erstellen.Tableau Agent kann dabei helfen.

Unabhängig davon, ob es sich um eine Berechnung handelt, die Tableau Agent für Sie erstellt hat, oder ob sie Teil Ihres Datensatzes ist, können Sie Tableau Agent bitten, die Berechnung zu erläutern.Beispiel: „Erkläre die Berechnung der Werktage zwischen Bestellung und Versand.“

Auf diese Weise können Sie nicht nur überprüfen, ob die Berechnung Ihren Anforderungen entspricht, sondern mithilfe dieser Funktion auch Ihre Kompetenz im Umgang mit berechneten Feldern in Ihrer Tableau-Analyse verbessern.

![Tableau Agent-Konversationsbereich mit Beschreibung einer Berechnung.](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_calc_description_extended.png)

#### Berechnungen bearbeiten

Sie können jede Berechnung, die Tableau Agent für Sie erstellt hat, jederzeit bearbeiten.Sie können die Berechnung manuell bearbeiten oder Tableau Agent um Hilfe bitten.

Um eine Berechnung zu bearbeiten, gehen Sie wie folgt vor:

1. Suchen Sie im Konversationsbereich nach der Berechnung, die Sie bearbeiten möchten.
2. Klicken Sie auf Bearbeiten.
3. Nehmen Sie Ihre Änderungen manuell im Berechnungseditor vor und klicken Sie auf OK oder beschreiben Sie die Änderungen, die Sie vornehmen möchten, im Konversationsbereich von Tableau Agent und überlassen Sie die Änderungen Tableau Agent.
    
    ![Eine Visualisierung, die ein Balkendiagramm mit geöffnetem Berechnungseditor und Tableau Agent-Konversationsbereich zeigt.Im Konversationsbereich ist die Schaltfläche „Bearbeiten“ hervorgehoben.](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_calc_edit.png)

Um Tableau Agent aufzufordern, eine vorhandene Berechnung imDatenbereich zu aktualisieren, öffnen Sie die Berechnung zunächst im Berechnungseditor.

1. Klicken Sie mit der rechten Maustaste (Befehl+Klick unter MacOS) auf das Feld im Bereich Daten.
2. Wählen Sie Bearbeiten… aus.
3. Nehmen Sie Ihre Änderungen manuell im Berechnungseditor vor und klicken Sie auf OK oder beschreiben Sie die Änderungen, die Sie vornehmen möchten, im Konversationsbereich von Tableau Agent und überlassen Sie die Änderungen Tableau Agent.

#### Berechnungseinschränkungen

Beim Erstellen von Berechnungen mit Tableau Agent wird die folgende Funktionalität noch nicht unterstützt:

- Beim Erstellen einer Berechnung kann Tableau Agent bisher keine klärenden Fragen stellen.Möglicherweise müssen Sie spezifisch sein oder iterieren, z. B. durch die Angabe „Ändern Sie die Groß- und Kleinschreibung des Felds VORNAME“, wenn der Name mehrerer Felder das Wort „Name“ enthält.
- Verfügbare Berechnungen können je nach Verbindungstyp variieren.Beispielsweise werden bestimmte Datumsfunktionen wie [DATEPARSE](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_date.htm#dateparse) nur von Datenextrakten und einigen Connectoren unterstützt.
    
    Wenn Ihre Anfrage eine Funktion beinhaltet, die von Ihrer Live-Datenverbindung nicht unterstützt wird, kann es sein, dass Tableau Agent die Berechnung für Sie erstellt, aber sie fehlerhaft ist.Um die Berechnung verwenden zu können, müssen Sie zunächst einen Extrakt aus Ihrer Datenquelle erstellen.In manchen Fällen können Sie möglicherweise alternative Funktionen anfordern, z. B. die Verwendung von DATE anstelle von DATEPARSE.Weitere Informationen zu diesen Alternativen finden Sie in der [Dokumentation zu den Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_all_categories.htm).
- Tableau Agent kann keine Berechnung erstellen und diese dann automatisch in der Visualisierung verwenden. Führen Sie diesen Prozess stattdessen in zwei Schritten aus.Bitten Sie um die Berechnung und fügen Sie sie dem Datenbereich hinzu. Fordern Sie dann die Visualisierung an und verweisen Sie anhand des Namens auf das neue berechnete Feld.

### Verwenden von Filtern

Sie können Tableau Agent in natürlicher Sprache bitten, Ihre Visualisierung zu filtern.Tableau Agent wird daraufhin versuchen, Ihre Anfrage zu verstehen und eine optimale Lösung zurückzugeben. Manchmal kann jedoch Ihre Hilfe erforderlich sein, damit Tableau Agent die gewünschte Antwort zurückgeben kann.Wenn Sie beispielsweise Felder mit hoher Kardinalität haben, also Felder mit vielen Werten, werden Sie von Tableau Agent möglicherweise aufgefordert, die gewünschten Werte auszuwählen.

In solchen Fällen können Sie im Tableau Agent-Bereich Filter hinzufügen auswählen. Tableau Agent öffnet daraufhin das Dialogfeld Filter.Wählen Sie einfach die gewünschten Werte und danach OK aus, um Ihren Filter zur Visualisierung hinzuzufügen.

![Ein Visulisierungs-Arbeitsbereich mit dem Tableau Agent-Bereich, in dem beschrieben wird, wie man einen Filter hinzufügt, und einem offenen Filterdialog.](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_filter.png)

### Wiederherstellung von Gesprächsverlauf und Visualisierung

Ihre Interaktion mit Tableau Agent erfolgt im Konversationsbereich.In diesem Bereich bietet Tableau Agent Analysevorschläge und verwaltet Ihren Gesprächsverlauf für diese Sitzung.Wenn Sie eine neue Frage stellen, wird die Visualisierung selbst aktualisiert, aber im Konversationsbereich wird ein Verlauf aller Ihrer Anfragen und der Antworten von Tableau Agent gespeichert.

Er verfügt außerdem über interaktive Elemente wie die Schaltfläche Mit Tableau Agent wiederholen![Schaltfläche mit gebogenem Pfeil zum erneuten Generieren vorgeschlagener Fragen](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_retry_button.png), mit der Sie Tableau Agent auffordern können, das LLM erneut mit demselben Prompt abzufragen und eine andere Version der Visualisierung zu erstellen, oder Neu erstellen![Schaltfläche „Neu erstellen“](/tableau/current/de-de/online/de-de/Img/tab_gai_recreate_button.png), um zu einer vorherigen Visualisierung zurückzukehren, ohne das LLM abzufragen, sodass dieselben Ergebnisse beibehalten werden.

Wenn Sie den Konversationsbereich während derselben Sitzung schließen und erneut öffnen, bleibt Ihr Konversationsverlauf bestehen.Wenn Sie Ihre Arbeitsmappe schließen, wird die Konversation mit Tableau Agent gelöscht.Der Konversationsverlauf wird nicht gespeichert und wird beim nächsten Öffnen der veröffentlichten oder gespeicherten Arbeitsmappe nicht angezeigt.

Tableau Agent ist Blatt-basiert.Andere Arbeitsblätter in Ihrer Arbeitsmappe werden nicht berücksichtigt und Konversationen können nicht zwischen Arbeitsblättern geteilt werden.Wenn Sie zu einem neuen Blatt wechseln, wird eine neue Konversation gestartet.

Wenn Sie möchten, dass Tableau Agent den Kontext Ihrer bisherigen Aktivitäten vergisst, beginnen Sie ein neues Blatt, sodass im Konversationsbereich kein Verlauf vorhanden ist.

## Tipps für optimale Ergebnisse mit Tableau Agent

Tableau Agent tut sein Bestes, um Ihre Absichten und Ihre Daten zu verstehen.Aber es ist immer noch ein Lernprozess.Nutzen Sie die folgenden Tipps, damit Tableau Agent sein Bestes gibt und Ihnen großartige Ergebnisse liefert.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>Tipp</th><th>Problem</th><th>Gewünschte Aktion</th></tr><tr><td><b>Verwenden Sie saubere Daten</b></td><td>Unübersichtliche Daten sind schwer zu analysieren und Tableau Agent weiß nicht, wie es Ihre Daten für Sie bereinigen und vorbereiten soll.</td><td><ul><li><p>Verwenden Sie <a href="https://help.tableau.com/current/pro/desktop/de-de/datasource_recommended.htm" target="_blank">zertifizierte Datenquellen</a>.Je besser die Datenqualität, desto bessere Ergebnisse kann Tableau Agent liefern.</p></li><li><p>Bereinigen und bereiten Sie Ihre unordentlichen Daten vor der Analyse vor.</p></li><li><p>Stellen Sie sicher, dass die Feldnamen beschreibend und eindeutig sind.</p></li></ul></td></tr><tr><td><b>Blenden Sie irrelevante Felder aus</b></td><td>Ähnlich benannte Felder in Ihrem Datensatz können für Tableau Agent verwirrend sein.</td><td>Blenden Sie nicht benötigte Felder aus. Tableau Agent verwendet dann diese ausgeblendeten Felder nicht.</td></tr><tr><td><b>Seien Sie vorsichtig mit Synonymen</b></td><td>Tableau Agent leistet gute Arbeit beim Verständnis gebräuchlicher Synonyme.Beispielsweise wüsste es, dass „Titel“ und „Filme“ auf ein Feld namens „Kinofilme“ zutreffen könnten.Es kennt jedoch keine unternehmensspezifische Terminologie oder Akronyme, die Sie möglicherweise verwenden.</td><td>Beziehen Sie sich auf die spezifischen Felder, die Sie interessieren, damit Tableau Agent präziser arbeitet.</td></tr><tr><td><b>Machen Sie Ihre Absicht deutlich</b></td><td>Tableau Agent versucht sein Bestes, Ihre Absicht zu erschließen, liegt dabei aber möglicherweise nicht immer richtig.</td><td>Wenn Sie wissen, dass Tableau Agent eine Visualisierung erstellen soll, verwenden Sie in Ihrer Anfrage Formulierungen wie „Zeig es mir“, „Erstelle eine Visualisierung“, „Erstelle ein Balkendiagramm“.Oder wenn Sie möchten, dass Tableau Agent eine Berechnung erstellt, beginnen Sie Ihre Anfrage mit dem Satz „Erstelle eine Berechnung, die …“</td></tr><tr><td><b>Geben Sie an, wie „top“ bewertet werden soll.</b></td><td>Anfragen wie „Top-Produkte“, „beste Verkäufer“, „höchstes Quartal“ können für Tableau Agent mehrdeutig sein und es weiß möglicherweise nicht, wie es bewerten soll, was „Top“, „am besten“ oder „am höchsten“ ist.</td><td>Geben Sie an, wie „top“ gemessen und dargestellt werden soll.Bitten Sie Tableau Agent beispielsweise, Ihnen die „10 Top-Produkte nach Gewinn“ oder die „3 Top-Produkte nach Verkaufsvolumen“ anzuzeigen.</td></tr><tr><td><b>Verwenden spezifischer Terminologie in Ihren Anfragen</b></td><td>Tableau Agent kann Ihre Datenquelle nach den Feldnamen und den Daten in diesen Feldern durchsuchen, versteht die Daten jedoch nicht wirklich wie ein Mensch.</td><td>Je ausführlicher Ihre Anfrage ist, desto besser kann Tableau Agent eine relevante Visualisierung bereitstellen.Wenn Sie wissen, dass Ihre Daten mit einer Aggregation von MEDIAN statt AVERAGE ausgewertet werden sollen, geben Sie dies an.</td></tr><tr><td><b>Zerlegen Sie komplexe Aufgaben</b></td><td>Tableau Agent kann nicht in einem einzigen Schritt das Datenmodell aktualisieren und eine Visualisierung generieren.</td><td><p>Teilen Sie Ihre Aufgaben in Teile auf, und iterieren Sie.Beispiel:</p><ul><li><p>&lt; Aufgabe 1&gt; Erstelle eine Berechnung namens „Gewinn“.</p></li><li><p>&lt; Aufgabe 2&gt; Zeige mir, wie sich der Gewinn im Laufe der Zeit verändert hat.</p></li></ul></td></tr><tr><td><b>Stellen Sie nur Fragen zu Ihren Daten.</b></td><td>Tableau Agent ist kein Allzweck-Chatbot.Beratungsfragen wie „Wie soll ich meine Daten analysieren?“ oder allgemeine Fragen wie „Welche Katzenrasse ist das beste Haustier?“ können nicht beantwortet werden.</td><td>Stellen Sie Fragen zur Analyse Ihrer Daten und zur Iteration und eingehenderen Untersuchung der Visualisierungsergebnisse.</td></tr></tbody></table>

## Seien Sie der Mensch in der Runde

Wie bei jeder KI ist es wichtig, die Ergebnisse zu überprüfen, die Sie bei der Verwendung von Tableau Agent erhalten.Tableau Agent tut sein Bestes, um Ihre Daten und Ihre Absichten beim Stellen von Fragen zu verstehen, liegt aber möglicherweise nicht immer richtig.

Beispielsweise versucht Tableau Agent, einen Standard für Dinge wie die Datumsgranularität (etwa Jahr, Monat oder Tag) oder die Aggregation (etwa Median oder Durchschnitt) auszuwählen.Wenn Sie die gewünschte Aggregation kennen, geben Sie diese am besten in Ihrer Anfrage an.

Wenn Tableau Agent etwas falsch macht, können Sie entweder Ihre Anfrage neu formulieren und klarstellen, was Sie möchten, oder Sie können direkt mit der Visualisierung interagieren. Schließlich befinden Sie sich in der Standard-Umgebung zur Dokumenterstellung und haben Zugriff auf alle Funktionen von Tableau.

Sie können außerdem jederzeit Feedback zu den Ergebnissen geben, und zwar mit den Schaltflächen „Daumen hoch“ oder „Daumen runter“, die bei jeder Antwort von Tableau Agent angezeigt werden.

![Konversationsbereich von Einstein-Copilot mit hervorgehobenen Feedback-Schaltflächen](/tableau/current/de-de/online/de-de/Img/tab_gai_feedback1.png)

Wenn Sie auf die Option „Daumen nach unten“ klicken, sollten Sie zusätzliches Feedback geben, um zur Verbesserung der Antworten von Tableau Agent beizutragen.

![Dialogfeld mit den Feedback-Optionen für Einstein-Copilot](/tableau/current/de-de/online/de-de/Img/tab_gai_feedback2.png)

## Einschränkungen von Tableau Agent

Tableau stellt leistungsstarke Tools für den menschlichen Analysten bereit, und Tableau Agent bildet hier keine Ausnahme.Die KI in Tableau ist nicht dazu gedacht, Analysten und Datenforscher zu ersetzen, sondern ist vielmehr dazu da, Ihnen einen Schub zu geben.Ihre Teilnahme an diesem Verfahren ist von entscheidender Bedeutung.

### Arten der Analyse

Tableau Agent kann Beratungsfragen wie „Wie soll ich meine Daten analysieren?“ oder „Gibt es in diesen Daten eine Saisonalität?“ bisher noch nicht bewältigen.Stattdessen müssen Sie angeben, was Sie sehen möchten, z. B. „Wie hoch sind meine Umsätze im Laufe der Zeit?“

### Nicht unterstützte Funktionen

Tableau Agent hat (noch) keinen Zugriff auf alle Dokumenterstellungsfunktionen von Tableau.Es ist derzeit in der Webdokumenterstellung und in Tableau Desktop (ab Version 2025.1) verfügbar, wenn Sie mit einer Tableau Cloud-Site verbunden sind, auf der Tableau+ und KI in Tableau in den Site-Einstellungen aktiviert sind, oder wenn Sie mit einer Tableau Server-Site (Version 2025.3 und höher) verbunden sind, auf der KI in Tableau aktiviert ist.

Zu den Dingen, die Tableau Agent derzeit noch nicht kann, gehören:

- Auswählen einer für Sie geeigneten Datenquelle oder Durchführen einer Datenmodellierung (z. B. Erstellen von Verknüpfungen oder Beziehungen).
- Datentypen, Feldrollen oder Beschriftungsnamen ändern
- Formatieren einer Visualisierung, etwa durch Hinzufügen von Feldern zu den Eigenschaften der Markierungskarte,Beispielsweise Details oder Tooltips.
- Hinzufügen von Referenzlinien
- Organisieren oder Anpassen von Feldern mithilfe von Gruppen, Sets oder Parametern
- Schaffen von Interaktivität mit Elementen wie Filtersteuerelementen, Parametern und Aktionen
- Erstellen von Dashboards
- Analysieren großer Datensätze.Tableau Agent funktioniert nicht so gut, wenn Ihr Datensatz Hunderte oder Tausende von Feldern enthält, insbesondere wenn diese ähnlich benannt sind.Wenn Sie versuchen, nach Feldern mit hoher Kardinalität (viele unterschiedliche Werte für ein einzelnes Feld) zu filtern, müssen Sie Ihre Filtervorgänge in Tableau Agent möglicherweise manuell durchführen.
- Aktualisieren der Blockindizierung nach Datenmodelländerungen
- Unterstützung aller Sprachen.Tableau Agent unterstützt Englisch (en\_US) und einige andere Sprachen.Wenn die Feldnamen und -werte Ihrer Datenquelle nicht in derselben Sprache vorliegen wie Ihre Benutzerspracheinstellungen oder nicht in derselben Sprache wie die Sprache, in der Sie mit dem Agenten interagieren, verwenden Sie in Ihren Anfragen die genauen Feldnamen und -werte.Informationen zu den Sprachen, die Tableau Agent derzeit unterstützt, finden Sie unter [Von KI in Tableau unterstützte Sprachen und Gebietsschemata](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm#supported_Language).

## Andere Artikel in diesem Abschnitt