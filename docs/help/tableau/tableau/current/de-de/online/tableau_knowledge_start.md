---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a930974f580d1a1c829fe7945758438bd0d508c187d4274c5ea652751d64e98
title: Erste Schritte mit Tableau Knowledge
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/tableau_knowledge_start.md
canonical_url: https://help.tableau.com/current/online/de-de/tableau_knowledge_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9a2f19de2ca7733dfc062974f192d137a09360052760357d81e13166f94bda0
description: Introduces AI in Tableau features in Tableau Cloud for admins, analysts, and business users with trust layer security.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte mit Tableau Knowledge

Verwenden Sie diese Anleitung für den Einstieg in Tableau Knowledge.Die hier beschriebenen Vorgänge führen Sie durch die ersten Einrichtungsschritte und erklären, wie Sie Ihren ersten Wissensgraphen erstellen.

**Hinweis:** Tableau Knowledge ist derzeit nur auf Englisch verfügbar.

## Lizenzierung und Rollen

Tableau Knowledge ist in Tableau Cloud+ und Tableau+ verfügbar.

Ihre Tableau Cloud-Site-Rolle bestimmt die Aktionen, die Sie ausführen können:

| Aufgabe | Erforderliche Tableau Cloud-Site-Rolle |
| --- | --- |
| Erstellen, Ändern oder Löschen eines Wissensgraphen | Tableau Cloud Site-Admin Creator, Tableau Cloud Site-Admin Explorer und Tableau Cloud Creator |
| Abfragen eines Wissensgraphen als Benutzer oder über einen Agenten | Tableau Cloud Explorer oder Tableau Cloud Viewer |

**Hinweis:** Wenn ein Benutzer keine Anzeigeberechtigung für ein bestimmtes Asset hat, wird es nicht in seinem Wissensgraphen angezeigt.

## Aktivieren von Tableau Knowledge

Tableau Knowledge ist in Tableau Cloud zwar als Funktion vorhanden, sie wird aber ausgeblendet, bis Sie sie aktivieren.

So aktivieren Sie Tableau Knowledge:

1. Wenn Sie keine Salesforce-Organisation haben, erstellen Sie jetzt eine.Informationen zum Einrichten einer Salesforce-Organisation finden Sie unter [Aktivieren von KI für Ihre Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).
2. Klicken Sie in Tableau Cloud auf Einstellungen.
3. Suchen Sie den Abschnitt „KI-Einstellungen nach Feature“.
4. Suchen Sie die Zeile, in der Tableau Knowledge steht.
5. Klicken Sie in der Spalte Aktionen (…) auf die Auslassungspunkte und schalten Sie Tableau Knowledge auf Ein.
6. Klicken Sie oben auf der Seite „Einstellungen“ auf Speichern.
7. Die Registerkarte „Tableau Knowledge“ wird im linken Navigationsbereich angezeigt.

## Öffnen der Tableau Knowledge-Startseite

Um die Tableau Knowledge-Startseite zu öffnen, klicken Sie im linken Navigationsbereich auf Tableau Knowledge.Sollte „Tableau Knowledge“ nicht sichtbar sein, führen Sie die Schritte in [Aktivieren von Tableau Knowledge](#turn-on) durch.Tableau Knowledge wird in einem neuen Fenster geöffnet.Um zu Tableau Cloud zurückzukehren, klicken Sie unten auf der Seite auf die Schaltfläche Return to Tableau Cloud (Zurück zu Tableau Cloud).

## Die Tableau Knowledge-Startseite

Wenn Sie die Tableau Knowledge-Startseite öffnen, sehen Sie eine Übersicht über den Graphen-Zustand.Die Metriken beziehen sich _nur_ für den ausgewählten Wissensgraphen.Im Dashboard werden keine Daten dargestellt, wenn Sie noch keinen Graphen erstellt oder aktiviert haben.

Das Dashboard besteht aus mehreren Abschnitten:

1. **Knowledge Graph Selector (Wissensgraph-Auswahl)** – Die Auswahl zeigt bis zu 5 Wissensgraphen an.Der Standard-Wissensgraph steht an erster Stelle.Wenn Sie einen Graphen auswählen, ändert sich die restliche Seite, sodass die für den ausgewählten Graphen relevanten Informationen angezeigt werden.Es kann nur ein Wissensgraph als Standardwissensgraph festgelegt werden.Weitere Informationen finden Sie unter [Standard-Wissensgraph](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm#default-graph).
    
    **Hinweis:** Im Wissensgraphen werden nur die Knoten angezeigt, für die Sie eine Berechtigung zum Anzeigen haben.
2. **Metrics (Metriken)** – In diesem Abschnitt finden Sie die folgenden Datenpunkte:
    
    - **Context Coverage (Kontextabdeckung)** – der Prozentsatz der Entitäten, die über einen Mindest-Geschäftskontext verfügen, damit ein KI-Agent Fragen dazu interpretieren und beantworten kann.
    - **Total Nodes (Gesamtknoten)** – die Gesamtzahl der im Graphen enthaltenen Knoten.
    - **Relationships (Beziehungen)** – die Gesamtzahl der im Graphen enthaltenen Kanten für alle Knoten im Graphen.
    - **Issues (Probleme)** – die Anzahl der für den Wissensgraphen gemeldeten Probleme.Verwenden Sie den Tableau Agent for Knowledge oder das Chat-Menü für Vorschläge, um diese Probleme zu beheben und diese Zahl so niedrig wie möglich zu halten.Weitere Informationen finden Sie unter [Tableau Agent for Knowledge](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm#assistant).
3. **Health Score (Zustandsbewertung)**  – ein Prozentsatz, der angibt, wie gesund Ihr Wissensgraph ist.Je höher diese Zahl ist, desto besser.Das System berechnet diesen Prozentsatz anhand der durchschnittlichen Abschlussrate jedes Elements im Abschnitt „Quality Scorecard“.
4. **Quality Scorecard** – bietet eine Aufschlüsselung der Zustandsbewertung.Die Zustandsbewertung setzt sich aus den folgenden Metriken zusammen:
    
    - **Zertifizierung** – veröffentlichte Datenquellen erfordern eine Überprüfung und Zertifizierung, damit sie vertrauenswürdig sind.Dieser Graph gibt den Prozentsatz der zertifizierten Quellen an.
    - **Eigentümerschaft** – Für jeden Entitätstyp ist ein Eigentümer erforderlich.Der Graph stellt den Prozentsatz der Assets dar, die einen Eigentümer haben.
    - **Beschreibungen** – Wenn Entitäten Beschreibungen haben, verstehen Agenten, wofür sie gedacht sind.Dieser Graph stellt den Prozentsatz der Knoten dar, die Beschreibungen enthalten.
    - **Verbundene Knoten** – Nicht verbundene Knoten verwirren Agenten, während verbundene Knoten Agenten helfen, Beziehungen zwischen Knoten zu verstehen.Der Graph stellt den Prozentsatz der verbundenen Knoten dar.
5. **Empfohlene Aktionen** – eine KI-generierte Liste von Vorschlägen, die vom Tableau Agent for Knowledge vorgeschlagen werden, um die Leistung Ihres Wissensgraphen zu verbessern.Klicken Sie auf eine der Schaltflächen, um das Problem anzuzeigen, das Ihre Aufmerksamkeit erfordert.

## Erstellen Ihres ersten Wissensgraphen

1. Klicken Sie auf der Startseite von Tableau Knowledge auf Manage Graphs (Graphen verwalten).
2. Klicken Sie oben auf der Knowledge-Graph-Seite auf \+ Create Graph (+ Graphen erstellen).
3. Ihr erster Schritt besteht darin, die Arbeitsmappen auszuwählen, die in den Graphen aufgenommen werden sollen.Um eine Arbeitsmappe einzuschließen, klicken Sie auf die Registerkarte Workbooks (Arbeitsmappen).Im Widget werden die verfügbaren Arbeitsmappen angezeigt.Sie können die Ergebnisse im Widget auch suchen oder filtern.Um eine Arbeitsmappe auszuwählen, klicken Sie auf das entsprechende Kontrollkästchen.
4. Der nächste Schritt besteht darin, veröffentlichte Datenquellen auszuwählen, die in den Graphen aufgenommen werden sollen.Um eine Quelle einzubeziehen, klicken Sie auf die Registerkarte Published Data Sources (Veröffentlichte Datenquellen).Im Widget werden alle verfügbaren veröffentlichten Datenquellen angezeigt.Sie können die Ergebnisse im Widget auch suchen oder filtern.Um eine Quelle auszuwählen, klicken Sie auf das entsprechende Kontrollkästchen.
5. Wenn Sie die Auswahl abgeschlossen haben, klicken Sie auf Continue (Weiter).
6. Geben Sie dem Graphen im Feld „Graph Name“ einen eindeutigen Namen.
7. Fügen Sie eine optionale Beschreibung hinzu.
8. Klicken Sie unten auf der Seite auf Create Graph (Graph erstellen).
9. Aktualisieren Sie die Wissensgraph-Seite.Ihr neuer Wissensgraph wird angezeigt.Warten Sie, bis er fertig ist.Fahren Sie dann mit dem nächsten Schritt fort: [Festlegen des Wissensgraphen als Standard](#set-as-default).

## Festlegen des Wissensgraphen als Standard

Da Sie nur einen Graphen erstellt haben, machen Sie diesen Graphen zu Ihrem Standard-Wissensgraphen.Weitere Informationen finden Sie unter [Standard-Wissensgraph](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm#default-graph).

Wenn kein Standard-Wissensgraph festgelegt wird, wird eine Fehlermeldung angezeigt.Um diese Fehlermeldung zu entfernen, legen Sie den Wissensgraphen als Standard fest.

Gehen Sie dabei folgendermaßen vor:

1. Klicken Sie auf der Startseite von Tableau Knowledge auf Manage Graphs (Graphen verwalten).
2. Auf der Seite wird eine Kachel mit dem von Ihnen erstellten Wissensgraphen angezeigt.
3. Klicken Sie auf dieser Kachel auf das Menü „Mehr“ (3 vertikale Punkte).
4. Wählen Sie Set as default (Als Standard festlegen) aus.
5. Vergewissern Sie sich, dass auf der Seite „Manage Graphs“ (Graphen verwalten) bei der Kachel des Wissensgraphen ein Standard\-Symbol zu sehen ist.

## Navigieren in Ihrem Wissensgraphen

Sie können über die Graph- und Explorer-Ansichten im Wissensgraphen navigieren. Sie können auch nach einem bestimmten Knoten suchen oder einen Drilldown in den Graphen durchführen und einzelne Knoten analysieren.

**In der Graph-Ansicht**

So suchen Sie nach einem Knoten:

Geben Sie in die Suchleiste den Namen eines Knotens ein.Während der Eingabe werden die Suchergebnisse angezeigt.Klicken Sie auf ein Ergebnis, um direkt zum entsprechenden Knoten zu springen.

So vergrößern Sie die Ansicht:

Klicken Sie in der Navigationsleiste auf das Symbol „+“.

Auszoomen:

Klicken Sie in der Navigationsleiste auf das Symbol „-“.

So führen Sie einen Drilldown durch:

Doppelklicken Sie auf einen Knoten.

**In der Explorer-Ansicht**

So untersuchen Sie den Graphen:

Der Graph wird als vertikaler Baum dargestellt, bei dem jeder Knoten eingeklappt ist.Um einen Drilldown durchzuführen, erweitern Sie den entsprechenden Knoten.

So suchen Sie nach einem Knoten:

Geben Sie in die Suchleiste den Namen eines Knotens ein.Während der Eingabe werden die Suchergebnisse angezeigt.Klicken Sie auf ein Ergebnis, um direkt zum entsprechenden Knoten zu springen.

## Hinzufügen von globalen geschäftlichen Einstellungen

Globale geschäftliche Einstellungen werden auf den gesamten Wissensgraphen angewendet.Durch das Hinzufügen globaler geschäftlicher Einstellungen können Agenten:

- Verstehen, wie Daten im gesamten Unternehmen genutzt werden
- Terminologie erklären
- Die Grundsätze, nach denen das Unternehmen arbeitet, aufeinander abstimmen und erklären

Sie können entweder eine geschäftliche Einstellung erstellen, indem Sie eine einzelne Anweisung in natürlicher Sprache eingeben, oder eine Datei mit Ihren geschäftlichen Einstellungen hochladen.Für jede Einstellung in der Datei generiert Tableau Knowledge eine geschäftliche Einstellung.

Wenn Sie eine Datei verwenden, beachten Sie folgende Richtlinien:

- Trennen Sie jede geschäftliche Einstellung durch eine Leerzeile – eine Einstellung pro Absatz.
- Speichern Sie die Datei in einem der unterstützten Formate: PDF, DOCX, TXT, MD oder CSV.

So fügen Sie eine globale geschäftliche Einstellung hinzu:

1. Klicken Sie in Tableau Knowledge im Navigationsmenü auf der linken Seite auf Manage Graphs (Graphen verwalten).
2. Klicken Sie auf die Hinzufügen-Schaltfläche +.
3. Wählen Sie Add Business Preferences (Geschäftliche Einstellungen hinzufügen) aus.
4. Wählen Sie aus, wie Sie vorgehen möchten.Sie können entweder „Add Preference“ (Einstellung hinzufügen) auswählen, um eine einzelne Anweisung hinzuzufügen. Sie können aber auch Upload File (Datei hochladen) auswählen, um eine Einstellungsdatei hochzuladen.
5. Wenn Sie „Add Preference“ (Präferenz hinzufügen) ausgewählt haben, füllen Sie die Felder wie folgt aus:
    
    1. Title (Titel) – Sie können der geschäftlichen Einstellung zur einfacheren Identifizierung einen Titel geben.
    2. Scope (Bereich) – Dieses Feld kann nicht geändert werden.Es sollte „All entities (global)“ (Alle Entitäten (global)) lauten.
    3. Preference (Einstellung) – Fügen Sie Anweisungen für den Agenten hinzu.Zum Beispiel: „Wenn nach dem Umsatz gefragt wird, berechne die Summe immer mit TOTAL\_AMOUNT.“
    
    Klicken Sie auf Save, um Ihre Einstellungen zu speichern.
6. Wenn Sie „Upload a Document“ (Dokument hochladen) ausgewählt haben:
    
    1. Ziehen Sie die jeweilige Datei per Drag-and-Drop in das Upload-Fenster, oder verwenden Sie die Schaltfläche „Browse“ (Durchsuchen), um Ihre Datei zu suchen.
    2. Füllen Sie die Felder wie folgt aus:
        
        1. Title (Titel) – Sie können der geschäftlichen Einstellung zur einfacheren Identifizierung einen Titel geben.
        2. Scope (Bereich) – Ändern Sie diesen Eintrag nicht, er sollte „All entities (global)“ (Alle Entitäten (global)) lauten
    
    Klicken Sie auf Save, um Ihre Einstellungen zu speichern.

## Verbinden Ihres Wissensgraphen mit dem Tableau Model Context Protocol (MCP)

Die Verbindung Ihres Wissensgraphen mit dem Tableau-MCP-Server ermöglicht es Tableau Agent und anderen Agenten, Ihren Wissensgraphen abzufragen.Um sich mit dem Tableau MCP-Server vertraut zu machen, lesen Sie die Anleitung unter [Erste Schritte](https://tableau.github.io/tableau-mcp/docs/getting-started).

## Weitere Informationen

Klicken Sie auf der Startseite auf die Schaltfläche Start Tour (Tour starten), um eine interaktive Einführung in die Menüelemente und kontextbezogene Hilfe für Tableau Knowledge-Seiten zu erhalten.

## Siehe auch

- [Über Tableau Knowledge](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm)
- [Tableau Cloud-Hilfe](https://help.tableau.com/current/online/de-de/tableau-online-home.htm)
- [Tableau Cloud: Tableau MCP Server](https://tableau.github.io/tableau-mcp/docs/intro)
- [Salesforce-Hilfe: Tableau](https://help.salesforce.com/s/articleView?id=analytics.tableau.htm&type=5)