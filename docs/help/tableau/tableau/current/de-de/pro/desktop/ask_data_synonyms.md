---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 518f3f5144c4ac717b9db8ce5f0e3b69889c71c9fab5c68b40f581a4bdc34886
title: Hinzufügen von Synonymen für "Frag die Daten"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35c017265bc248dab69fa10e76950cb1e6823794b08875543c8a52c848ce77be
description: Wichtige Änderungen bei „Frag die Daten“ und Metriken
products:
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Synonymen für "Frag die Daten"

**Wichtige Änderungen bei „Frag die Daten“ und Metriken**

„Frag die Daten“ und Metriken-Features von Tableau wurden in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt. Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-gpt) (Wie Tableau GPT und Tableau Pulse das Datenerlebnis neu gestalten).

Benutzer verwenden möglicherweise nicht dieselbe Terminologie wie in Ihrer Datenquelle. Datenquellenbesitzer und Tableau-Administratoren können daher Synonyme für bestimmte Datenfeldnamen und -werte hinzufügen. Die Synonyme, die Sie eingeben, sind in Ihrer gesamten Organisation verfügbar. Somit wird die Datenanalyse für alle Beteiligten schneller und einfacher.

**Hinweis:** Sie können keine Synonyme verwenden, die analytische Standardbegriffe wie "by" oder "max" widerspiegeln. Sie können auch keine Synonyme für die folgenden Datentypen erstellen: Sätze, Partitionen, Cluster, Hierarchien, kombinierte Felder, Tabellenberechnungen oder Längen- und Breitengrad.

## Hinzufügen von Feld- und Wertsynonymen für eine bestimmte Datenquelle oder Linse

1. Gehen Sie zur [Registerkarte "Frag die Daten" für eine Datenquelle oder einzelne Linse](https://help.tableau.com/current/pro/desktop/de-de/ask_data_optimize.htm#Changing).
2. Zeigen Sie mit dem Mauszeiger auf ein Datenquellenfeld auf der linken Seite und klicken Sie auf das Stiftsymbol Felddetails bearbeiten.
    
    ![Eine Liste von Feldern mit dem Bearbeitungssymbol neben einem Wert.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_synonyms.png)
3. Im Textfeld Synonyme können Sie Synonyme für den Feldnamen eingeben.
4. Um Synonyme für Feldwerte einzugeben, klicken Sie auf den Pfeil in der linken unteren Ecke.
    
    ![Branchenfeld-Detailfenster mit der hervorgehobenen Angabe, dass es 85 eindeutige Werte gibt, die ausgeblendet sind.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_value_synonyms_collapsed.png)
    
    Verwenden Sie dann das Suchfeld, um bestimmte Werte zu finden, und geben Sie rechts Synonyme für sie ein.
    
    ![Das Branchenfeld-Detailfenster mit 85 eindeutigen Werten wurde erweitert, um Beispiele für Branchenwerte und ihre Synonyme anzuzeigen. Beispielsweise werden Kreditgeber und Kreditgenossenschaften als Synonyme für die Bankenbranche angezeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_value_synonyms_expanded.png)
    
    **Tipp:** Um "Frag die Daten" (Ask Data) zu helfen, die Fragen der Benutzer besser zu interpretieren, machen Sie Synonyme für Feldwerte eindeutig und kurz.

## Hinzufügen von Synonymen für mehrere Datenquellen

Wenn ein Feld oder ein Wert in der gesamten Organisation ähnlich verwendet wird, sollten Sie Datenrollen einsetzen, um dieselben Synonyme auf mehrere Datenquellen anzuwenden. Beispielsweise eignen sich Datenrollen, wenn jede Tochtergesellschaft dieselben Namen für Geschäftsabteilungen verwendet oder wenn Produktlinien über einen konsistenten Satz von Unterprodukten verfügen.

Wenn Sie Datenrollen für Synonyme verwenden, sparen Sie jede Menge Zeit, da Sie sie zentral in Tableau Cloud oder Tableau Server verwalten können. Über "Frag die Daten" können Sie neue Datenrollen veröffentlichen und vorhandene anwenden, die in "Frag die Daten" oder [Tableau Prep](https://help.tableau.com/current/prep/de-de/prep_validate_data.htm) erstellt wurden.

### Veröffentlichen von Synonymen für eine neue Datenrolle

1. Führen Sie die Schritte zum [Hinzufügen von Feldnamen und Wertsynonymen](#Add) für eine bestimmte Datenquelle aus.
2. Wählen Sie im Menü Datenrolle die Option Datenrolle veröffentlichen aus.
3. Geben Sie einen Namen für die Rolle ein, und klicken Sie auf Veröffentlichen.

### Anwenden von Synonymen aus einer vorhandenen Datenrolle

**Hinweis:** Beim Anwenden vorhandener Datenrollen können Sie nur Rollen auswählen, auf die Sie zugreifen können.

1. Gehen Sie zur [Registerkarte "Frag die Daten" für eine Datenquelle oder einzelne Linse](https://help.tableau.com/current/pro/desktop/de-de/ask_data_optimize.htm#Changing).
2. Zeigen Sie mit dem Mauszeiger auf ein Datenfeld auf der linken Seite und klicken Sie auf das Stiftsymbol Felddetails bearbeiten.
    
    ![Eine Liste von Feldern mit dem Bearbeitungssymbol neben einem Wert.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_synonyms.png)
3. Wählen Sie im Menü Datenrolle die Option Datenrolle übernehmen aus.
4. Geben Sie Suchbegriffe ein, um die Liste der Rollen einzugrenzen. Wählen Sie dann eine Rolle aus der Liste aus, und klicken Sie auf Übernehmen.  
    
    Synonyme aus der Rolle werden ausgegraut angezeigt, Sie können sie jedoch [auf der zentralen Seite für die Datenrolle bearbeiten](#Edit).
    
    ![Ein Felddetailfenster, in dem Synonyme für „Branche“ angezeigt werden.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_role_synonyms.png)
    
    Ausgegraute Synonyme müssen auf der Datenrollen-Seite bearbeitet werden. In diesem Beispiel stammt "Area" (Bereich) von einer Datenrolle, während "Vertical" (Vertikal) spezifisch für die aktuelle Datenquelle ist.

### Ändern oder Entfernen einer angewendeten Datenrolle

**Hinweis:** Sie können integrierte Datenrollen für geografische Felder, beispielsweise "Land/Region", "Bundesland/Kanton", "Provinz" oder "Ort", nicht ändern.

1. Gehen Sie zur [Registerkarte "Frag die Daten" für eine Datenquelle oder einzelne Linse](https://help.tableau.com/current/pro/desktop/de-de/ask_data_optimize.htm#Changing).
2. Zeigen Sie mit dem Mauszeiger auf ein Datenquellenfeld auf der linken Seite und klicken Sie auf das Symbol Felddetails bearbeiten ![Bleistiftsymbol.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_edit_pencil.png).
3. Klicken Sie auf den Namen der aktuell angewendeten Datenrolle, und wählen Sie Andere Datenrolle übernehmen oder Datenrolle entfernen aus.
    
    ![Ein Fenster, das Datenrollendetails für das Feld „Branche“ anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_role_menu.png)

### Bearbeiten von Feldnamen- oder Wertsynonymen für eine Datenrolle

1. Gehen Sie zur [Registerkarte "Frag die Daten" für eine Datenquelle oder einzelne Linse](https://help.tableau.com/current/pro/desktop/de-de/ask_data_optimize.htm#Changing).
2. Zeigen Sie mit dem Mauszeiger auf ein Datenquellenfeld auf der linken Seite und klicken Sie auf das Symbol Felddetails bearbeiten ![Bleistiftsymbol.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_edit_pencil.png).
3. Klicken Sie auf den Namen der aktuell angewendeten Datenrolle, und wählen Sie Datenrolle anzeigen aus.
4. Gehen Sie auf der zentralen Seite für die Datenrolle wie folgt vor:
    - Wenn Sie Synonyme für den Feldnamen bearbeiten möchten, klicken Sie oben auf den Bereich Synonyme. Fügen Sie dann Synonyme im Textfeld hinzu oder entfernen Sie sie und klicken Sie auf Speichern.
        
        ![Die Benutzeroberfläche für Synonyme mit einem Bearbeitungssymbol.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_role_browser.png)
    - Um Synonyme für Feldwerte zu bearbeiten, klicken Sie auf das Bleistiftsymbol neben Werte.
        
        ![Das Bearbeitungssymbol für Datenrollenwerte.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_role_value_pencil.png)
        
        Bearbeiten Sie dann die Werte in der Spalte Synonyme und klicken Sie auf Speichern. Verwenden Sie für Felder mit langen Wertelisten das Suchfeld rechts, um den Bereich einzugrenzen.
        
        ![Eine Tabelle, die Werte mit ihren Synonymen auflistet.](/tableau/current/de-de/pro/desktop/de-de/Img/ask_data_role_value_edit.png)