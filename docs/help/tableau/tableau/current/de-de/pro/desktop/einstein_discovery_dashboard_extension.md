---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0f1bc6e446c553faaeececd842eae5eb895711e0bb6211474e1ddf9ca10dd6e
title: Erkunden von Vorhersagen in Tableau mit der Einstein Discovery-Dashboarderweiterung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/einstein_discovery_dashboard_extension.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_dashboard_extension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22c0781204befcb70c6dc3740cef51ca52193327e5ef3241a17788a6a1e4516a
description: Surface real-time Einstein Discovery predictions in dashboards with the dashboard extension.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erkunden von Vorhersagen in Tableau mit der Einstein Discovery-Dashboarderweiterung

Nutzen Sie die Einstein Discovery-Dashboarderweiterung, um Echtzeitvorhersagen in Tableau anzuzeigen. Die Dashboarderweiterung generiert interaktiv und bei Bedarf Vorhersagen mithilfe eines Einstein Discovery-Vorhersagemodells für Quelldaten aus Ihrer Tableau-Arbeitsmappe.

![Beispiel eines Dashboards mit Vorhersagen von Einstein Discovery](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_dashext_intro.gif)

Klicken Sie im Dashboard auf Markierungen, um dynamische Vorhersagen, wichtige Treiber und Möglichkeiten zur Verbesserung der Vorhersagen auf der Grundlage des Einstein Discovery-Vorhersagemodells anzuzeigen  
  

Dashboard-Autoren können die Dashboarderweiterung so konfigurieren, dass Vorhersagen wie im Bild oben gezeigt aus aggregierten Daten in einem Arbeitsblatt ausgeführt werden, oder Parameter verwenden, damit Dashboard-Benutzer "Was-wäre-wenn"-Szenarien auf der Basis eines einzelnen Satzes von Eingabewerten ansehen können.

Weitere Informationen zum Hinzufügen der Einstein Discovery-Dashboarderweiterung finden Sie unter [Hinzufügen und Konfigurieren der Einstein Discovery-Dashboarderweiterung](#Add) in diesem Thema. Siehe auch [Voraussetzungen für den Zugriff](https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_predictions.htm#Requirem).  
  

![Hinzufügen und Konfigurieren der Einstein Discovery-Dashboarderweiterung.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_dashext_intro_parameters.gif)

Wählen Sie Eingabeparameter aus, um zu sehen, wie sich diese Werte auf die Vorhersagen auswirken können.

Weitere Informationen zu Einstein Discovery finden Sie unter [Introduction to Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about.htm&type=5) (Einführung in Einstein Discovery) und [Enhanced Analytics with Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about_analytics.htm&type=5) (Erweiterte Analyse mit Einstein Discovery) in der Salesforce-Hilfe. Sie können Ihr Wissen auch mit dem Trail [Einblicke in Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home) erweitern.

**Hinweis**: Einstein Discovery in Tableau wird von [salesforce.com](https://www.salesforce.com/) unterstützt. Schlagen Sie die geltenden Bedingungen in Ihrer Vereinbarung mit [salesforce.com](https://www.salesforce.com/) nach.

## Nutzung der Einstein Discovery-Dashboarderweiterung

Um Vorhersagen in einem Dashboard anzusehen, das die Einstein Discovery-Dashboarderweiterung verwendet, müssen Sie in der Ansicht unterschiedliche Markierungen oder Parameterwerte auswählen. Die Vorhersagen werden basierend auf den Daten in Ihrer Auswahl aktualisiert.

Möglicherweise müssen Sie sich bei dem Konto der Salesforce-Organisation anmelden, das Zugriff auf die von der Dashboarderweiterung verwendete Vorhersagedefinition hat.

In Tableau Desktop müssen Sie sich jedes Mal bei Ihrem Salesforce-Konto anmelden, wenn Sie die Einstein Discovery-Dashboarderweiterung verwenden möchten. Wenn Salesforce Sie automatisch von Ihrer Sitzung abmeldet, müssen Sie möglicherweise die Dashboarderweiterung neu laden (klicken Sie auf den Dropdown-Pfeil auf dem Erweiterungsobjekt und wählen Sie dann **Neu laden**).

In Tableau Cloud und Tableau Server sollten Sie sich nur einmal anmelden müssen, wenn Ihre Anmeldedaten mit Ihren Tableau-Kontoeinstellungen gespeichert sind.

Zugehörige Informationen finden Sie unter [Verwenden von Dashboarderweiterungen](https://help.tableau.com/current/online/de-de/dashboard_extensions.htm) in der Tableau-Hilfe.

### So lesen Sie Einstein Discovery-Vorhersagen

Die Dashboarderweiterung besteht aus drei Bereichen:

- **Vorhersage**: Das vorhergesagte Ergebnis
- **Top-Prädiktoren**: Bedingungen, die das vorhergesagte Ergebnis beeinflussen
- **Verbesserungsmöglichkeiten**: Maßnahmenvorschläge zur Verbesserung des vorhergesagten Ergebnisses

  
![Ein Balkendiagramm, das die Anzahl der Bestellungen nach Servicelevel des Transportunternehmens anzeigt, wobei die Einstein Discovery-Vorhersagen für die Daten hervorgehoben sind.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_explained_lg.png)

  

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><thead><tr><th>Bereich</th><th>Beschreibung</th><th>Beispiel</th></tr></thead><tbody><tr><td><p><b>Vorhersage</b></p><p>Die Vorhersage spiegelt das Ziel des Anwendungsfalls wider.</p></td><td><p>Das Ziel ist es, ein Ergebnis zu maximieren oder zu minimieren. Ihr Ziel kann es beispielsweise sein, die Lieferzeit zu minimieren oder den durchschnittlichen Umsatz pro Sendung zu maximieren.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/EDpredictions_outcome.png" alt="Die Einstein Discovery-Vorhersage zeigt eine 74-%ige Wahrscheinlichkeit einer pünktlichen Lieferung für 165 ausgewählte Zeilen in einer Visualisierung."></p></td></tr><tr><td><p><b>Top-Prädiktoren</b></p><p>Bedingungen, die sich am stärksten auf das vorhergesagte Ergebnis auswirken, in abnehmender Reihenfolge der Auswirkungsstärke.</p></td><td><p>Eine <b>Bedingung</b> ist ein Datenwert, der mit einem Feld verbunden ist.</p><p>Ein <b>Prädiktor</b> besteht aus einer oder zwei Bedingungen. Wenn zwei Bedingungen angezeigt werden, werden sie durch <i>und</i> verbunden, um die Schnittmenge dieser Bedingungen darzustellen.</p><p>Grün (Pfeil nach oben) zeigt an, dass der Prädiktor das vorhergesagte Ergebnis verbessert.</p><p>Rot (Pfeil nach unten) gibt an, dass der Prädiktor das vorhergesagte Ergebnis verschlechtert.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/EDpredictions_tp.png" alt="Liste der Top-Prädiktoren, die von Einstein Discovery bereitgestellt werden."></p></td></tr><tr><td><p><b>Verbesserungsmöglichkeiten</b></p><p>Maßnahmenvorschläge zur Verbesserung des vorhergesagten Ergebnisses.</p></td><td><p>Verbesserungen sind mit Faktoren verbunden, auf die der Benutzer möglicherweise Einfluss nehmen kann, wie z.&nbsp;B. die Versandart oder die Mitgliedsart eines Abonnenten.</p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/EDpredictions_actions.png" alt="Liste der vorgeschlagenen Maßnahmen unter der Überschrift „So können Sie dies verbessern“."></p></td></tr></tbody></table>

  

## Hinzufügen und Konfigurieren der Einstein Discovery-Dashboarderweiterung

Zum Konfigurieren und Verwenden der Einstein Discovery-Dashboarderweiterung in Tableau benötigen Sie:

- Zugriff auf die Salesforce-Organisation und Tableau Desktop, Tableau Server oder Tableau Cloud.
- Eine Einstein Discovery-Vorhersagedefinition, die in Salesforce bereitgestellt wird.
- Quelldaten in Tableau mit Feldern, die mit den von der Einstein Discovery-Vorhersagedefinition benötigten Modellfeldern übereinstimmen.
- Ein Tableau-Arbeitsblatt, das die Quelldaten für die Vorhersage enthält.
- Zusätzliche Arbeitsblätter, die im Dashboard als Filter verwendet werden können.
- Die Einstein Discovery-Dashboarderweiterung in einem Dashboard.

Zum Konfigurieren und Verwenden von Einstein Discovery-Vorhersagen in Tableau benötigen Sie und alle Personen, die Vorhersagen in einer Tableau-Arbeitsmappe anzeigen möchten, bestimmte Lizenzen, Zugriffe und Berechtigungen in Salesforce und Tableau. Weitere Informationen finden Sie im Abschnitt [Voraussetzungen für den Zugriff](https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_predictions.htm#Requirem).

### Vorbereiten des Modells und der Arbeitsmappe

1. Erstellen Sie die Einstein Discovery-Vorhersagedefinition, die Sie verwenden möchten, und setzen Sie sie ein. Sie können auch eine Vorhersagedefinition verwenden, die bereits jemand anderes erstellt und eingesetzt hat. Weitere Informationen finden Sie unter [Erstellen, Bereitstellen und Verwalten von Modellen](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) in der Salesforce-Hilfe.
2. Erstellen Sie eine Tableau-Arbeitsmappe, die eine Datenquelle mit Feldern verwendet, die auf alle von der Einstein Discovery-Vorhersagedefinition benötigten Modellfelder übertragen werden können.
3. Erstellen Sie ein Arbeitsblatt, das die Quelldaten für die Dashboarderweiterung enthält.  
      
    Diese Quelldaten müssen alle Felder enthalten, die für die Einstein Discovery-Vorhersagedefinition zur Vorhersage eines Ergebnisses erforderlich sind. Außerdem müssen die Quelldaten mit der Granularität übereinstimmen, die die Einstein Discovery-Vorhersagedefinition erwartet. Wenn die Vorhersagedefinition beispielsweise Umsätze pro Einzelauftrag erwartet, dann müssen Ihre Tableau-Daten Felder auf der Detailebene einzelner Aufträge enthalten.  
      
    - **Arbeitsblätter** unterstützen Vorhersagen für mehrere Datenzeilen (Massenvorhersagen). Das Arbeitsblatt kann die erforderlichen Felder in den Containern "Zeilen" oder "Spalten" oder in den Eigenschaften der Karte "Markierungen" enthalten. Das Arbeitsblatt muss im Dashboard nicht sichtbar sein; eine einfache Ansicht reicht aus. Sie könnten beispielsweise eine Texttabelle erstellen.  
          
        ![Tabelle mit Quelldaten für die Produktlieferung.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_sourcedata_texttable.png)  
          
        Oder ein einfaches Balkendiagramm.  
          
        ![Ein leeres Diagramm mit einer horizontalen Achse mit der Bezeichnung „Jährliche Vertragsmenge“](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_sourcedata_barchart.png)  
          
        Das Arbeitsblatt, das als Quelldatenblatt für das Modell verwendet wird, darf nicht mehr als 50.000 Datenzeilen enthalten. Die Felder in der Ansicht können keine Kennzahlennamen oder Kennzahlenwerte sein.
    - Die **Parameter** unterstützen einzeilige Vorhersagen. Um das Arbeitsblatt einzurichten, müssen Sie die Parameter in der Ansicht anzeigen. Sie brauchen der Ansicht für dieses Arbeitsblatt keine Felder hinzuzufügen. Beispiel:  
          
        ![Beispiel für Parameter, die für Quelldaten in einem Arbeitsblatt eingerichtet wurden.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_paramters.png)
4. Erstellen Sie ein oder mehrere Arbeitsblätter mit Visualisierungen, die Sie im Dashboard auf **Als Filter verwenden** setzen können.  
      
    Die Visualisierung kann eine Teilmenge der vom Modell verwendeten Felder verwenden. Wenn Sie in diesen Dashboardansichten auf Markierungen klicken, werden die Vorhersagen in der Dashboarderweiterung aktualisiert.
5. Erstellen des Dashboards. Klicken Sie im Bereich **Objekte** auf **Schwebend**. Ziehen Sie das Quelldatenarbeitsblatt aus dem Bereich **Blätter** auf die Arbeitsfläche. Ändern Sie die Größe und blenden Sie das Blatt aus, damit die Benutzer es nicht im Dashboard sehen können. Ziehen Sie außerdem ein oder mehrere Blätter auf die Arbeitsfläche, damit diese als Filter im Dashboard dienen.  
      
    ![Beispiel für das Erstellen eines Dashboards mit mehreren Blättern.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_dashbrd_sheets.png)  
      
    Setzen Sie im Menü Blattobjekt mindestens ein Arbeitsblatt mit einer Visualisierung auf **Als Filter verwenden**.
    
    ![Ein Balkendiagramm zeigt die Pünktlichkeitsleistung verschiedener Lieferanten, wobei die Option „Als Filter verwenden“ hervorgehoben ist.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_useasfilter.png)

### Konfigurieren der Erweiterung

1. Wählen Sie im Bereich **Objekte** die Option **Schwebend** aus und ziehen Sie dann das Objekt **Erweiterung** auf die Dashboardarbeitsfläche. Wählen Sie in Tableau Exchange die Option **Einstein Discovery** aus.  
      
    Melden Sie sich bei Ihrem Salesforce-Konto an. Nachdem Sie sich angemeldet haben, wird eine Webseite geöffnet, auf der Sie gefragt werden, ob Sie Ihrem Salesforce-Konto den Zugriff auf Tableau erlauben möchten. Klicken Sie zum Fortfahren auf **Zulassen**, und schließen Sie dann in Ihrem Browser die entsprechende Registerkarte.  
      
    Auf Tableau Desktop müssen Sie sich jedes Mal bei Ihrem Salesforce-Konto anmelden, wenn Sie die Einstein Discovery-Dashboarderweiterung verwenden möchten. Wenn Salesforce Sie automatisch von Ihrer Sitzung abmeldet, müssen Sie möglicherweise die Dashboarderweiterung neu laden (klicken Sie auf den Dropdown-Pfeil auf dem Erweiterungsobjekt und wählen Sie dann **Neu laden**). Diese Timeout-Einstellung ist konfigurierbar. Weitere Informationen finden Sie unter [Sitzungseinstellungen in Profile bearbeiten](https://help.salesforce.com/articleView?id=sf.users_profiles_session.htm&type=5) in der Salesforce-Hilfe.  
      
    In Tableau Cloud und Tableau Server sollten Sie sich nur einmal anmelden müssen, wenn Ihre Anmeldedaten mit Ihren Tableau-Kontoeinstellungen gespeichert sind.
2. Konfigurieren der Dashboarderweiterung.  
      
    Klicken Sie unter **Vorhersagedefinition** auf _Vorhersagen suchen_, und wählen Sie dann den Namen eines in Salesforce bereitgestellten Vorhersagemodells aus.  
      
    Wählen Sie **Arbeitsblatt** oder **Parameter** als Quelldaten für die Vorhersagen aus. "Arbeitsblatt" liefert Vorhersagen basierend auf einer ausgewählten Markierung mit aggregierten Werten. "Parameter" unterstützt interaktive "Was-wäre-wenn"-Vorhersageanalysen für Einzelsätze von Eingabewerten.  
      
    Klicken Sie unter **Arbeitsblatt** auf **Option auswählen** und wählen Sie dann den Namen des Arbeitsblatts mit den Quelldaten aus. Für **Parameter** ist keine andere Einstellung erforderlich.  
      
    ![Formular zur Auswahl von Vorhersagedefinitionen und Datenquellen.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_settings1.png)  
      
    Klicken Sie auf **Fortfahren**.
3. Ordnen Sie die Felder aus dem Modell den Feldern im Arbeitsblatt zu. Die Erweiterung ordnet Felder automatisch auf der Basis von Namen zu, sofern dies möglich ist.  
      
    Um Zuordnungen hinzuzufügen oder zu ändern, klicken Sie in das Suchfeld neben einem Vorhersagefeld und wählen dann einen Namen aus der Liste der verfügbaren Arbeitsblattfelder oder Parameter aus.  
      
    ![Um Zuordnungen hinzuzufügen oder zu ändern, klicken Sie in das Suchfeld neben einem Vorhersagefeld und wählen Sie einen Namen aus der Liste der verfügbaren Arbeitsblattfelder oder Parameter aus.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_dashext_settings2.gif)  
      
    Sie müssen alle Felder zuordnen, um mit dem nächsten Satz von Konfigurationseinstellungen fortzufahren. Wenn Sie kein passendes Listenfeld sehen, [nutzen Sie diese Schritte zur Fehlerbehebung](#Troubleshooting).  
      
    Klicken Sie auf **Weiter**, um fortzufahren.
4. Wählen Sie die Optionen für die Anzeige von Vorhersagen aus.  
      
    ![Ein Formular zum Konfigurieren der Vorhersageeinstellungen.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_settings3.png)  
      
    **Vorhersagebeschriftung**: Klicken Sie auf das Feld und geben Sie eine Beschriftung ein, die dem von Ihnen vorhergesagten Ergebnis entspricht, z. B. _Wahrscheinlichkeit einer pünktlichen Lieferung_. Der Name des eingesetzten Modells wird standardmäßig angezeigt.  
      
    **Einheit des Vorhersagewerts**: Geben Sie ein Symbol oder einen Text ein, der die Einheit für den Vorhersagewert angibt. Beispiel: %. Wenn die Einheit vor dem Wert angezeigt werden soll, wählen Sie **Einheit vor dem Wert** aus. Beispielsweise könnte ein Währungssymbol (z. B. $) einem Währungsbetrag vorausgehen.  
      
    **Aggregation**: Geben Sie an, wie die ausgewählten Datensätze (**Durchschnitt ,** **Median oder Summe)** im Quelldatenarbeitsblatt aggregiert werden sollen. Tableau aggregiert Ihre ausgewählten Daten zu einem einzigen Wertesatz, den es als Eingabe an die Einstein Discovery-Vorhersagedefinition übergibt. Die Granularität muss mit der für das Modell erwarteten Granularität übereinstimmen.  
      
    **Top-Prädiktoren**: Geben Sie an, ob die Top-Prädiktoren, die sich auf die Vorhersage auswirken, angezeigt werden sollen. Sie können auch die Anzahl der angezeigten Top-Prädiktoren angeben, und ob die Auswirkungswerte neben jedem Prädiktor angezeigt werden sollen.  
      
    **Top-Verbesserungen:** Geben Sie an, ob Informationen über Möglichkeiten zur Verbesserung der Wahrscheinlichkeit des vorhergesagten Ergebnisses angezeigt werden sollen. Sie können auch die Anzahl der angezeigten Verbesserungen festlegen, und ob die Auswirkungswerte neben jeder Verbesserung angezeigt werden sollen. Geben Sie für den **Verbesserungsschwellenwert in Prozent** eine Prozentzahl (0 bis 99) an, um Verbesserungen nur dann anzuzeigen, wenn sie die Vorhersage um diesen Prozentsatz verbessern.  
      
    **Vorhersagewarnungen anzeigen**: Geben Sie an, ob Warnungen zum Vorhersagemodell angezeigt werden sollen, z. B. fehlende Werte in erforderlichen Feldern oder Werte außerhalb des zulässigen Bereichs.  
      
    Ziehen Sie in Erwägung, anfangs alles anzeigen zu lassen und dann eine Feinabstimmung vorzunehmen, die Sie am Ende mit Ihrem Dashboard-Publikum teilen.
5. Klicken Sie auf **Fertig**. Tableau übergibt die Daten sofort an die gewünschte Einstein Discovery-Vorhersagedefinition und zeigt dann das Ergebnis an.
6. Achten Sie darauf, dass im Dashboard mindestens ein Arbeitsblatt auf **Als Filter verwenden** eingestellt ist. Jedes Arbeitsblatt im Dashboard, das auf **Als Filter verwenden** eingestellt ist, veranlasst die Erweiterung, die Vorhersagen basierend auf der aktuellen Auswahl zu aktualisieren.

Testen Sie Ihr Dashboard, indem Sie verschiedene Markierungen und Bereiche im Dashboard anklicken und auswählen (oder indem Sie verschiedene Parameterwerte auswählen), um zu sehen, welches Ergebnis Einstein Discovery für diese Teilmenge der Daten vorhersagt.

![Das Dashboard zeigt dynamische Vorhersagen, wichtige Treiber und Möglichkeiten zur Verbesserung der Vorhersagen auf der Grundlage des Einstein Discovery-Vorhersagemodells an.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_dashext_intro.gif)

Speichern Sie die Arbeitsmappe in Tableau Cloud oder Tableau Server. Oder veröffentlichen Sie das Dashboard von Tableau Desktop auf Ihrer Tableau Cloud- oder Tableau Server-Site, um es mit mehr Personen zu teilen. Explorer und Viewer mit Zugriff auf dieselbe Salesforce-Organisation und eine Tableau-Lizenz für Einstein Discovery, einer Tableau CRM Plus-Lizenz oder einer Einstein Predictions-Lizenz können die Erweiterung nutzen.

## Fehlerbehebung bei der Feldzuordnung

Wenn ein Feld, das Sie verwenden möchten, nicht in der Liste der verfügbaren Felder enthalten ist, müssen Sie möglicherweise den Datentyp in Tableau für das Feld überprüfen.

Einstein Discovery und Tableau erkennen Dimensionen, Kennzahlen und Datentypen nicht immer auf die gleiche Weise, so dass Sie möglicherweise den Datentyp und die Rolle (Dimension oder Kennzahl) im Datenbereich des Arbeitsblatts ändern müssen, um damit diese mit der Feldinterpretation von Einstein Discovery übereinstimmen.

1. Schließen Sie das Fenster **Erweiterung: Einstein Discovery**.
2. Gehen Sie zum Quelldatenarbeitsblatt. Ändern Sie im Datenfenster den Datentyp und die Rolle eines fehlerhaften Feldes in Tableau so, dass sie mit dem Datentyp und der Rolle des Einstein Discovery-Feldes in den Zuordnungseinstellungen übereinstimmen. Wenn Sie den Datentyp oder die Rolle geändert haben, müssen Sie die fehlerhaften Felder in der Ansicht durch die aktualisierten Felder aus dem Datenfenster ersetzen.
3. Klicken Sie im Dashboard auf das Dropdown-Menü für die Erweiterung, und wählen Sie dann **Konfigurieren** aus. Fahren Sie mit den Einstellungen für die Feldzuordnung fort, und wählen Sie die Felder aus der Liste aus.
4. Wenn Sie die erwarteten Felder immer noch nicht in der Liste sehen können, gehen Sie zurück zum Quelldatenarbeitsblatt. Entfernen Sie die Felder, die bei der Zuordnung fehlen, aus der Karte "Markierungen" oder den Containern "Zeilen" oder "Spalten".  
      
    Ziehen Sie dann die fehlenden Felder aus dem Datenfenster in den Bereich QuickInfo der Karte "Markierungen".
5. Wiederholen Sie Schritt 3, um die Felder für die Zuordnung auszuwählen.