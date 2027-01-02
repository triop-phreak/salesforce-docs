---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f628f22a968c55864098f34f3c66181a7268b8246606819c74b7172a2f8aad5d
title: Erkunden Ihrer Dashboards mit Tableau Agent
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8704229ff2ad1307bf06b32238fcbc6cd0dd8e0f95d6f15642a35e53864427d4
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erkunden Ihrer Dashboards mit Tableau Agent

Tableau Agent in Dashboards ist ein KI-Assistent, der Geschäftsanwendern helfen kann:

- Eine Zusammenfassung zu erhalten, worum es in dem Dashboard geht
- Einblicke in die Visualisierungen in dem Dashboard zu erhalten
- Differenzierte Fragen in natürlicher Sprache zu stellen

Als Dashboard-Autor können Sie jede Funktion auf der Dashboard-Ebene aktivieren oder deaktivieren.Sie können die Dashboard-Erkenntnisse auch so konfigurieren, dass bestimmte Arbeitsblätter ein- oder ausgeschlossen werden oder der Fokus nur auf bestimmten Typen von Erkenntnissen liegt.

Beim Erstellen eines Dashboards kann Tableau Agent Ihnen zum gegenwärtigen Zeitpunkt nicht helfen.

## Erste Schritte

Bevor Sie Tableau Agent in Dashboards verwenden können, müssen Sie einige Dinge einrichten.

### Allgemeine Anforderungen

- Stellen Sie sicher, dass Ihre Datenquellen und Arbeitsmappen für die Nutzung durch Künstliche Intelligenz (KI) optimiert sind.Weitere Informationen finden Sie unter [Best Practices für Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm).
- Aktivieren Sie Tableau Agent in Dashboards für Ihre Site.
    
    - **Tableau Cloud**: Erfordert Tableau Cloud+, Tableau+ oder eine Tableau Cloud-Test-Site.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau für Ihre Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).
    - **Tableau Server** (Version 2026.3 und höher): Derzeit in der Beta-Phase.Erfordert, dass Sie explizit zustimmen („Opt-in“) und über Tableau Server+ verfügen.Bei Verwendung eines benutzerdefinierten Gateways mit OAuth-Authentifizierung ist Tableau Agent in Dashboards nicht verfügbar.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).
- Gewähren Sie Ihren Dashboard-Benutzern die Arbeitsmappenberechtigungen „KI-Zugriff“ und „Vollständige Datenabfrage“.Weitere Informationen finden Sie unter [Voraussetzungen](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm#prerequisites).

### Anforderungen an Dashboard-Verbraucher

Um als Benutzer, der ein Dashboard nutzt, auf Tableau Agent in Dashboards zugreifen zu können, ist Folgendes erforderlich:

- Sie müssen sich in einem Dashboard befinden.Die Funktionen von Tableau Agent in Dashboards sind für Arbeitsblätter oder Storys nicht verfügbar.
- Sie müssen bei einer Tableau Cloud-Site mit Tableau Cloud+, Tableau+, einer Tableau Cloud-Test-Site oder einer Tableau Server-Site (Version 2026.3 oder höher) mit Tableau Server+ angemeldet sein.Tableau Agent in Dashboards muss aktiviert sein.
- Sie müssen über die Berechtigungen „KI-Zugriff“ und „Vollständige Datenabfrage“ für jede Arbeitsmappe verfügen, in der Sie Tableau Agent in Dashboards verwenden möchten.Wenn Sie in Tableau Cloud ab Version 2026.3.1 ein Dashboard öffnen und keinen Zugriff haben, können Sie diesen anfordern (sofern von Ihrem Administrator aktiviert).Eine E-Mail wird direkt an den Autor der Arbeitsmappe gesendet, um Ihnen Zugriff zu gewähren.
- Das Dashboard muss mindestens eine Visualisierung enthalten, und diese Visualisierung darf nicht leer sein.

**Hinweis**: Jede Funktion (Dashboard-Übersicht, Dashboard-Erkenntnisse und Dashboard F&A) kann vom Dashboard-Autor aktiviert oder deaktiviert werden.Welche Funktionen aktiviert sind, bestimmt, auf was Sie in Ihrem Dashboard zugreifen können.

## Dashboard-Verbraucher

Als Dashboard-Verbraucher nutzen Sie diese Funktionen, um einen Überblick über Ihre Dashboards zu erhalten, Erkenntnisse zu gewinnen und die Daten tiefer zu analysieren, indem Sie Ihre eigenen Fragen stellen.

### Dashboard-Übersicht

Die Funktion „Dashboard-Übersicht“ soll Ihnen Aufschluss geben, worum es in dem Dashboard geht.Im Grunde beantwortet dieses Feature die Frage, „Ist dieses Dashboard das, was ich für meine analytische Frage benötige?“.

Im Allgemeinen ist dieses Feature eher für Benutzer nützlich, die neu mit diesem Dashboard sind oder die eine ganz allgemeine Zusammenfassung zu dem Inhalt haben möchten.Wenn die zugrunde liegenden Daten aktualisiert werden, kann sich diese Zusammenfassung auch entsprechend ändern.

![Ein Tableau-Dashboard mit geöffnetem Tableau Agent und einer Dashboard-Zusammenfassung](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_overview_264.1.png)

#### Dashboard-Übersicht abrufen

1. Klicken Sie in einem Dashboard auf das Tableau Agent-Symbol ![Tableau Agent-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_desktop_agent_icon.png), um den Bereich „Tableau Agent“ zu öffnen, und klicken Sie dann auf OK.
2. Wählen Sie in diesem Tableau Agent-Bereich Dashboard-Übersicht abrufen aus.Ab Version 2026.3.1 können Sie auch nach einer Übersicht fragen, indem Sie in das Textfeld tippen.
    
    ![Tableau Agent-Begrüßungsbildschirm für Dashboard-Verbraucher.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Um Ihre Dashboard-Übersicht zu aktualisieren, klicken Sie in dem Textfeld auf die Schaltfläche mit dem Pluszeichen (+), und wählen Sie dann Dashboard-Übersicht abrufen im Aktionsmenü (...) aus, oder fordern Sie eine neue Übersicht an, indem Sie Text in das Textfeld eingeben.
    
    ![Tableau Agent-Bereich mit dem Aktionsmenü.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Dashboard-Erkenntnisse

Die Funktion „Dashboard-Erkenntnisse“ hilft Ihnen, die Analysen in einem Dashboard zu verstehen.Dieses Feature untersucht die jeweiligen Visualisierungen in dem Dashboard und stellt für jede einzelne Visualisierung in natürlicher Sprache Erkenntnisse bereit, die es aus den Daten zieht. „Dashboard-Erkenntnisse“ ist für Benutzer hilfreich, die ein tieferes Verständnis der analytischen Story in dem Dashboard benötigen.Wenn die zugrunde liegenden Daten aktualisiert werden, können sich diese Erkenntnisse auch entsprechend ändern.

**Hinweis**: Das Feature „Dashboard-Erkenntnisse“ hat derzeit nur Zugriff auf die Daten, die in dem Dashboard verwendet werden (die verfügbar sind, wenn Sie das Dashboard herunterladen).Alle ungenutzten Felder in Ihrer Datenquelle sind für Tableau Agent nicht zugänglich und werden auch nicht in die zusammengestellten Erkenntnisse einbezogen.

![Ein Dashboard mit geöffnetem Tableau Agent, der eine Liste mit Erkenntnissen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_insights_264.1.png)

#### Dashboard-Erkenntnisse abrufen

1. Wenn Sie den Bereich „Tableau Agent“ zum ersten Mal in einem Dashboard öffnen, klicken Sie auf das Tableau Agent-Symbol ![Tableau Agent-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_desktop_agent_icon.png).Klicken Sie dann auf OK.
2. Wählen Sie Dashboard-Erkenntnisse abrufen aus.Ab Version 2026.3.1 können Sie auch nach Erkenntnissen fragen, indem Sie in das Textfeld tippen.
    
    ![Tableau Agent-Begrüßungsbildschirm für Dashboard-Verbraucher.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. Wenn Sie sich in einem vorhandenen Dashboard befinden und bereits eine Dashboard-Übersicht angefordert haben, führen Sie einen der folgenden Schritte aus:
    
    - Klicken Sie auf die Schaltfläche mit dem Pluszeichen (+), und wählen Sie dann Dashboard-Erkenntnisse abrufen im Aktionsmenü (...) aus.
    - Fragen Sie nach Dashboard-Erkenntnissen, indem Sie Text in das Textfeld eingeben.
        
        ![Tableau Agent-Bereich mit dem Aktionsmenü.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_actions_menu_264.1.png)

### Dashboard F&A

Mithilfe von Dashboard F&A können Sie die Daten auf Ihrem Dashboard sowie die zugrunde liegende Datenquelle tiefer analysieren.In dem Textfeld können Sie Fragen zu Ihren Daten in natürlicher Sprache stellen.

#### Unterstützte Fragetypen

Zur Unterstützung von Benutzeranorderungen und -fragen stehen Tableau Agent diverse Hauptaktionen zur Verfügung, darunter:

- **„Slice and Dice“ mit Dimensionen**: „Zeig mir die Aufschlüsselung von Einweisungen in die Notaufnahme nach Spezialgebiet und Schweregrad an.“
- **Filtern nach Dimensionen oder Kennzahlen**: „Wie viele dieser Besuche entfielen auf Patienten unter 18 Jahren, die letztendlich aufgenommen wurden?“
- **Arbeiten mit Datumsangaben**: „Wie war die durchschnittliche Wartezeit in der ersten Juniwoche 2025?“
- **Vergleichen mehrerer Kennzahlen und Dimensionen**: „Wie haben sich – pro Standort – unsere CSAT-Werte mit unseren Wartezeiten für Mai, Juni und Juli dieses Jahres im Vergleich zum letzten Jahr entwickelt?“
- **Erhalt datengestützter Hypothesen, warum etwas passiert ist**: „Was hat die verbesserten CSAT-Ergebnisse in Meadowbrook im Mai bewirkt?“
- **Tiefer in die Details gehen**: „Wie viele der hohen CSAT-Werte stammten aus Schichten, in denen ein Therapie-Hund vorhanden war?“

Vermeiden Sie Fragen nach Allgemeinwissen oder Faktoren, die außerhalb des Dashboards liegen.Beispielsweise könnte Tableau Agent die Frage „Wirken sich die Aktienmärkte auf meine Gewinne aus?“ unmöglich beantworten – es sei denn, Ihre Datenquelle enthält Aktiendaten.

![Ein Tableau-Dashboard mit geöffnetem Tableau Agent, der Text- und Tabellenergebnisse als Antwort auf eine Frage zu den Daten anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_Q_A_264.1.png)

#### Datenwertstichproben

Um die Antworten zu verbessern, muss Tableau Agent nicht nur die Feldnamen in Ihrem Datensatz verstehen, sondern auch die spezifischen Textwerte, die in diesen Feldern enthalten sind.Ab Version 2026.3.1 fertigt Tableau Agent beim Start automatisch eine Stichprobe Ihrer Daten an.

**Funktionsweise der Stichprobenentnahme**

1. **Automatischer Hintergrundscan**: Wenn Sie Tableau Agent in einer Dashboard-Sitzung öffnen, beginnt Tableau Agent im Hintergrund, Stichproben aus Textfeldern zu entnehmen.Nach der Stichprobenerstellung werden Datenwerte zwischengespeichert und für nachfolgende Sitzungen wiederverwendet, um die Leistung zu optimieren (wobei nach 24 Stunden – oder wenn sich die Struktur der Datenquelle ändert – automatisch ein erneuter Scan erfolgt).
2. **Statusbenachrichtigungen**: Tableau Agent zeigt einen entsprechenden Indikator an, während der Scanvorgang aktiv ausgeführt wird.Nach Abschluss wird dieser Indikator automatisch ausgeblendet.
3. **Sofortige Interaktion**: Sie müssen nicht warten, bis der Stichprobenvorgang abgeschlossen ist, bevor Sie eine Frage stellen.Wenn Sie jedoch warten, bis der Scanvorgang abgeschlossen ist, können sich die Antworten verbessern.

**Welche Daten werden in die Stichprobe einbezogen?**

- **Textdimensionen**: Bis zu 50 Kategorie-/Textdimensionen pro Datenquelle.
- **Wertelimit**: Bis zu 100 einzelne Stichprobenwerte pro Textfeld.
- **Ausgeschlossene Felder**: Ausgeblendete Felder, ID-/Schlüsselspalten (z. B. Felder, die auf „\_id“ oder „\_uuid“ enden), numerische Kennzahlen und Datumsangaben sind ausgeschlossen.
- **Sicherheit und Sicherheit auf Zeilenebene**: Die Stichprobenentnahme erfolgt strikt unter den Anmeldeinformationen Ihres aktiven Benutzers, wodurch sichergestellt wird, dass Sicherheit auf Zeilenebene (Row-Level Security, RLS) aufrecht erhalten bleibt.Nicht autorisierte Werte werden niemals in Stichproben erfasst oder offengelegt.

#### Filter

Ab Version 2026.3 kann Tableau Agent relevante Dashboard-Filter in Form eines Filter-Chips als zusätzlichen Kontext vorschlagen, wenn Sie eine Frage im Textfeld stellen.

**Was in einem Filter-Chip enthalten ist**:

- **Enthalten**: Filter mit einem sichtbaren Steuerelement auf dem Dashboard (einschließlich Parametersteuerelementen, die einen Visualisierungsfilter beeinflussen oder steuern) oder Filter, die über Dashboard-Arbeitsblätter hinweg gemeinsam genutzt werden.
- **Nicht enthalten**: Visualisierungs-lokale Filter, zu denen es kein sichtbares Benutzeroberflächen-Steuerelement gibt oder die nicht über mehrere Blätter hinweg gemeinsam genutzt werden.Visualisierungs-lokale Filter werden jedoch trotzdem im Hintergrund als Kontext an die KI-Engine übergeben.

**Hinweis**: Tableau Agent verwendet beim Erstellen von Dashboard-Übersichten oder -Erkenntnissen alle im Dashboard enthaltenen Filter.

![Tableau Agent-Bereich, in dem der Filter-Chip im Textfeld angezeigt wird.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_qa_filter_chip.png)

- Klicken Sie im Textfeld auf den Filter-Chip, um die Liste der enthaltenen Filter anzuzeigen.
- Sie können Dashboard-Kontextfilter überschreiben, wenn sich Ihre Frage auf ein Feld für diese konkrete Visualisierung bezieht.
- Der Filterkontext wird aus einem Snapshot des Arbeitsmappenstatus erfasst, wenn Ihre Frage übermittelt wird, und nicht live aktualisiert.Wenn Sie einen Filter ändern, nachdem Sie eine Frage gestellt haben, aber bevor Sie eine Antwort erhalten, spiegelt die Antwort den Filterstatus zum Zeitpunkt der Übermittlung wider, und der Chip sollte dies anzeigen.
- Klicken Sie auf das X auf dem Filter-Chip, wenn diese Filter nicht als Kontext für Ihre Anfrage einbezogen werden sollen.

#### Stellen von Fragen zu Ihren Daten

1. Wenn Sie den Bereich „Tableau Agent“ zum ersten Mal in einem Dashboard öffnen, klicken Sie auf das Tableau Agent-Symbol ![Tableau Agent-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_desktop_agent_icon.png).Klicken Sie dann auf OK.
2. Geben Sie Ihre Frage in natürlicher Sprache in das Textfeld ein.
    
    **Hinweis**: Für Dashboard F&A benötigen Sie sowohl die Berechtigungen „KI-Zugriff“ als auch „Vollständige Datenabfrage“, um diese Funktion nutzen zu können.Ab Version 2026.3.1 können Sie, wenn dies von Ihrem Administrator aktiviert wurde, den Zugriff direkt im Tableau Agent-Bereich anfordern.Eine E-Mail wird automatisch an den Autor Ihrer Arbeitsmappe gesendet, um Ihnen Zugriff zu gewähren.Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#DashboardAgent).

Tableau Agent gibt eine Antwort in einem Tabellenformat oder – ab Version 2026.3 – sogar eine Visualisierung zurück, auf die Sie mit der Maus zeigen können, um Quickinfos zu den Markierungen einzublenden.

![Tableau Agent-Bereich mit einer Visualisierung im Antwortfenster](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Verwenden Sie die Möglichkeit zum Herauslösen ![Der Tableau Agent-Bereich mit dem Symbol zum Herauslösen.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_qa_popout_icon.png) (ab Version 2026.3) oben im Tableau Agent-Bereich, um den Bereich in einem unverankerten Fenster zu öffnen.
    
    ![Der Tableau Agent-Bereich, der als frei schwebendes Fenster, das aus dem Bereich herausgelöst wurde, dargestellt wird.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_qa_popout.png)
- Wenn die Antwort zu lange dauert, können Sie im Textfeld auf die Option „Anfrage beenden“ (Version 2026.3 und höher) klicken und Ihre Frage erneut stellen.
    
    ![Tableau Agent-Bereich mit der Option „Anfrage beenden“ im Textfeld.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_qa_stop_request.png)
- Wenn die Antwort falsch ist und Sie eine Fehlerbehebung für die Antwort durchführen möchten, können Sie die technischen Details kopieren, um sie an Ihren Administrator zu senden.Weitere Informationen finden Sie unter [Fehlerbehebung bei Tableau Agent-Ergebnissen](#Troubleshoot-results).

## Dashboard-Autoren

**Tipp**: Um optimale Ergebnisse mit Tableau Agent zu erzielen, stellen Sie sicher, dass Ihre Daten für die LLM-Nutzung optimiert sind.Siehe dazu [Verbessern der Antwortqualität für Dashboard F&A](#improve_response) und [Best Practices für Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm).

Als Dashboard-Autor muss Tableau Agent in einem vorhandenen Dashboard verwendet werden – beim Erstellen eines Dashboards kann Ihnen das Feature nicht helfen.Um auf Tableau Agent in Dashboards zuzugreifen, navigieren Sie zu einer Dashboard-Registerkarte in der Webdokumenterstellungs-Umgebung einer Arbeitsmappe, und klicken Sie dann in der Symbolleiste auf das Tableau Agent-Symbol ![Tableau Agent-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_desktop_agent_icon.png).Dadurch wird der Bereich geöffnet.Akzeptieren Sie den Haftungsausschluss, um fortzufahren.

Wenn der Bereich „Tableau Agent“ in einem Dashboard geöffnet ist, haben Sie mehrere Optionen.Sie können:

- Auf eine Schaltfläche klicken, um die Dashboard-Übersicht oder -Erkenntnisse anzuzeigen.
- Nach einer Übersicht oder nach Erkenntnissen (Version 2026.3.1 und höher) fragen oder mithilfe des Textfelds Fragen zu Ihren Daten stellen.
- Die Tableau Agent-Einstellungen konfigurieren.

### Aktivieren von Tableau Agent in Dashboards für Verbraucher

Damit Ihre Dashboard-Benutzer auf die Funktionen „Dashboard-Übersicht“, „Dashboard-Erkenntnisse“ und „Dashboard F&A“ zugreifen können, müssen Sie ihnen die Berechtigungen „KI-Zugriff“ und „Vollständige Datenabfrage“ erteilen.Indem Sie Ihren Benutzern diese Berechtigungen erteilen, werden alle Funktionen standardmäßig aktiviert und im Dashboard verfügbar gemacht.

In Tableau Cloud können Benutzer ab Version 2026.3.1, wenn dies vom Administrator aktiviert wurde, den Zugriff auch direkt im Tableau Agent-Bereich anfordern.Wenn sie auf die Schaltfläche Zugriff anfordern klicken, wird automatisch eine E-Mail an den Dashboard-Autor gesendet, sofern diese Option für Ihre Site konfiguriert ist.Weitere Informationen finden Sie unter [Konfigurieren der KI in Tableau](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Sie können die Tableau Agent-Funktionen pro Dashboard anpassen und jede einzelne nach Bedarf aktivieren und deaktivieren.

1. Klicken Sie in einem Dashboard im Erstellungsmodus auf das Tableau Agent-Symbol ![Tableau Agent-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_desktop_agent_icon.png), um Tableau Agent zu öffnen.Wenn Sie den Bereich zum ersten Mal öffnen, klicken Sie auf OK.
2. Klicken Sie unten im Bereich „Tableau Agent“ auf Einstellungen konfigurieren.
    
    ![Der Bereich „Tableau Agent“ mit der Begrüßungsnachricht und zwei Schaltflächen für „Dashboard-Übersicht abrufen“ und „Dashboard-Erkenntnisse abrufen“.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. Klicken Sie für jede Funktion auf die Umschaltfläche neben Auf diesem Dashboard zeigen.
    
    ![Bereich „Einstellungen konfigurieren“ von Tableau Agent, wenn dieser von einem Dashboard aus geöffnet wird.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_configure_settings_264.1.png)

### Verbessern der Antwortqualität für Dashboard F&A

_Wird in Tableau Cloud (Tableau Cloud+ oder Tableau+) ab Version 2026.2.6 unterstützt_

Damit Tableau Agent bei Dashboard-F&A präzisere, unternehmensspezifische Antworten bereitstellen kann, können Sie geschäftliche Einstellungen konfigurieren, um die für den Agenten verfügbaren Datenquellen-Metadaten zu kuratieren.

Mithilfe von Geschäftseinstellungen können Sie Regeln, Anweisungen oder Standardverhalten angeben, um Tableau Agent bei der Beantwortung geschäftsspezifischer Fragen zu Ihren Datenquellen zu unterstützen (z. B. „Produkte sind auf Lager, wenn quantity\_on\_hand einen positiven Wert hat“ oder „Jahr standardmäßig auf Geschäftsjahr festlegen“).Geschäftseinstellungen erklären, wie ein Unternehmen Daten nutzt.

Geschäftseinstellungen gelten auf Ebene der Arbeitsmappe.Wenn Sie Geschäftseinstellungen in eine Arbeitsmappe hochladen, wird sich Tableau Agent für alle Dashboards, die dieser Arbeitsmappe zugeordnet sind, auf das Dokument mit den Geschäftseinstellungen beziehen.

**Hinweis**: Ab Version 2026.3.1 können Sie geschäftliche Einstellungen auf Arbeitsmappenebene direkt in Ihrer Arbeitsmappe hochladen, Fehler anzeigen und bearbeiten.

#### Ebenen von geschäftlichen Einstellungen

Ab Version 2026.3 kann Tableau Agent in Dashboards mit Tableau Knowledge integriert werden, um globale geschäftliche Einstellungen zu erfassen.Tableau Knowledge ist eine Unternehmenslösung für das Wissensmanagement, die KI-Agenten hilft, die Daten und den geschäftlichen Kontext Ihrer Organisation zu verstehen, indem sie Inhalte von Tableau Cloud und geschäftliches Wissen zu Live-Wissensgraphen verknüpft.Weitere Informationen finden Sie unter [Über Tableau Knowledge](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm).

**Hinweis**: Damit Tableau Agent in Dashboards globale geschäftliche Einstellungen aufnehmen kann, die in Tableau Knowledge definiert sind, muss Tableau Knowledge in den Site-Einstellungen aktiviert sein.Tableau Knowledge ist nur in Tableau Cloud verfügbar.Weitere Informationen finden Sie unter [Aktivieren von KI für Ihre Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).

Geschäftliche Einstellungen können entweder auf der globalen Ebene (über Tableau Knowledge) oder auf der Ebene der Arbeitsmappe angewendet werden:

**Globale geschäftliche Einstellungen** (Tableau Knowledge):

- Werden direkt in Tableau Knowledge erstellt und verwaltet, um für einen gesamten Wissensgraphen zu gelten.
- Tableau Agent verwendet beim Verarbeiten und Beantworten von Benutzeranfragen globale geschäftliche Einstellungen, wenn die Arbeitsmappe als Knoten im Wissensgraphen enthalten ist und dieser Graph der Standardgraph ist.
    
    In Tableau Knowledge definierte globale Einstellungen werden von Tableau Agent beim Weiterleiten und Ausführen von Abfragen verwendet. Sie werden jedoch beim Abrufen oder Anzeigen der Liste der geschäftlichen Einstellungen auf Arbeitsmappenebene in Tableau nicht angezeigt.

**Geschäftliche Einstellungen auf Arbeitsmappenebene**:

- Werden über Tableau Agent in den Dashboard-Konfigurationseinstellungen direkt in eine bestimmte Arbeitsmappe hochgeladen.
- Tableau Agent verwendet diese Einstellungen bei der Beantwortung von Abfragen in den Dashboards dieser Arbeitsmappe.
- Die geschäftlichen Einstellungen der Arbeitsmappe sind sichtbar und zugänglich, wenn Sie die Liste der Einstellungen in den Arbeitsmappeneinstellungen anfordern oder verwalten.
- Wenn Sie Geschäftseinstellungen in eine Arbeitsmappe hochladen, wird sich Tableau Agent für alle Dashboards, die dieser Arbeitsmappe zugeordnet sind, auf das Dokument mit den Geschäftseinstellungen beziehen.
- Wenn Ihre Site Tableau Knowledge verwendet, erfasst Tableau Knowledge bei der Veröffentlichung der Arbeitsmappe automatisch geschäftliche Einstellungen auf Arbeitsmappenebene und nimmt sie in dem Arbeitsmappenknoten auf, sofern dieser im Wissensgraphen enthalten ist.

#### Anforderungen an eine Datei mit Geschäftseinstellungen

**Hinweis**: Um eine Datei mit geschäftlichen Einstellungen hochzuladen, müssen Ihnen KI-Zugriffsberechtigungen für die Arbeitsmappe erteilt worden sein, und Sie müssen über Schreib-/Bearbeitungsberechtigungen für die zugrunde liegende Arbeitsmappe oder die veröffentlichte Datenquelle (PDS) verfügen.

Wenn Sie eine Datei mit Geschäftseinstellungen erstellen, stellen Sie sicher, dass die Datei die folgenden Anforderungen erfüllt:

- **Dateiformate**: Unterstützte Dateitypen sind Textdateien (.txt) und Markdown-Dateien (.md).
    
    **Hinweis**: Globale Dokument-Uploads in Tableau Knowledge unterstützen auch .pdf-, .docx- und .csv-Dateien.
- **Struktur**: Beginnen Sie jedes Einstellungselement in einer neuen Zeile mit einem Hashtag (#).Tableau Agent liest diese Einzelposition als Kopfzeile.Sämtlicher Text nach der Kopfzeile bis zum nächsten Hashtag (#) wird als Bestandteil dieser Einstellung behandelt und zählt als eine Einstellung.
- **Limit für Einzelpositionen**: Unterstützt bis zu 50 Einstellungen (oder bis zu 8.000 Zeichen).
    
    **Hinweis**: Die Begrenzung auf 8.000 Zeichen beginnt ab der ersten gültigen Kopfzeile mit Einstellungen und schließt Leerzeichen mit ein (ausgenommen Frontmatter).Wenn eine Datei länger als 8.000 Zeichen ist, werden die Einstellungen der Reihe nach bis zu diesem Grenzwert geladen.Außerdem darf die gesamte Dateigröße (einschließlich Vorspann) 500 K nicht überschreiten.
- **Metadaten-Kopfzeile** (optional): Sie können am Anfang der Datei einen YAML-Front-Matter-Block zwischen Dreifach-Bindestrichen (---) einfügen, um die Verwendung zu beschreiben.Dieser Block wird als Bestandteil der Datei gespeichert, aber von Tableau Agent ignoriert.

Um Sie beim Erstellen einer Datei mit geschäftlichen Einstellungen zu unterstützen, können Sie eine Beispieldatei herunterladen und als Vorlage verwenden, indem Sie die vorgeschlagenen Inhalte durch Ihre eigenen Inhalte ersetzen.

![Markdown-Beispieldatei, die Beispiele für Geschäftseinstellungen zeigt, die von Tableau Agent in Dashboard F&A verwendet werden.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_business_preferences_sample.png)

#### Tipps zum Erstellen von Geschäftseinstellungen

Folgen Sie diesen Richtlinien beim Erstellen eines Dokuments mit Ihren eigenen Geschäftseinstellungen:

- **Fassen Sie sich kurz**: Schreiben Sie prägnante, einfache Anweisungen, um den Agenten nicht zu verwirren.
- **Beziehen Sie geschäftsspezifisches Wissen ein**: Definieren Sie fachgebietsspezifische Regeln, eindeutige Terminologie oder benutzerdefinierte Metriken (z. B. „Jahr standardmäßig auf Geschäftsjahr festlegen“).
- **Seien Sie explizit und spezifisch**: Beschreiben Sie die fachgebietsspezifische Logik klar und deutlich.Referenzieren Sie genaue Feldnamen und geben Sie an, wie Berechnungen angewendet werden, damit Tableau Agent Ihr Schema oder semantisches Modell nicht erraten muss.
- **Konflikte vermeiden**: Das Erstellen von geschäftlichen Einstellungen auf Arbeitsmappenebene, die mit den in Tableau Knowledge definierten globalen geschäftlichen Einstellungen in Konflikt stehen, kann für den Agenten verwirrend sein.
- **Vermeiden Sie Mehrdeutigkeiten**: Beseitigen Sie doppelte oder sich überschneidende Regeln.Stellen Sie sicher, dass jede Einzelposition eindeutig ist, damit Tableau Agent sie konsistent anwenden kann.
- **Teilen Sie komplexe Anweisungen auf**: Teilen Sie mehrstufige oder komplexe Logik in einzelne Präferenzen mit Aufzählungspunkten auf, um die Antwortgenauigkeit zu verbessern.

Weitere Tipps und Best Practices finden Sie unter „Erstellen von Geschäftseinstellungen“ in [Best Practices für Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm#create-business-preferences).

#### Aspekte und Einschränkungen

- Veröffentlichen Sie die Arbeitsmappe, um das hochgeladene Dokument mit den Geschäftseinstellungen als Teil Ihrer Konfigurationseinstellungen zu speichern.Wenn der Arbeitsmappenknoten auch in Tableau Knowledge vorhanden ist, werden die geschäftlichen Einstellungen auf Arbeitsmappenebene dort ebenfalls aktualisiert.Wenn Sie einen Entwurf schließen, werden hochgeladene Dateien nicht gespeichert.
- Wenn Sie von Tableau Desktop aus eine neue Aktualisierung in Tableau Cloud veröffentlichen, wird die Datei für geschäftliche Einstellungen entfernt.Laden Sie zuerst die Datei mit den geschäftlichen Einstellungen herunter, bevor Sie Aktualisierungen veröffentlichen, und laden Sie sie dann erneut hoch.
- Rückgängig und Wiederholen werden derzeit nicht unterstützt.Wenn Sie die falsche Datei hochladen, können Sie den vorherigen Zustand nicht mittels „Rückgängig“ wiederherstellen.Sie müssen Ihre Bearbeitungssitzung abbrechen und erneut öffnen, um eine andere Datei hochzuladen.
- Dokumente zu geschäftlichen Einstellungen gelten derzeit nur für die Dashboard-F&A-Funktion.

#### Hochladen oder Verwalten von Geschäftseinstellungen

1. Klicken Sie in einem Dashboard im Erstellungsmodus auf das Tableau Agent-Symbol ![Tableau Agent-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_desktop_agent_icon.png), um Tableau Agent zu öffnen.Wenn Sie den Bereich zum ersten Mal öffnen, klicken Sie auf OK.
2. Klicken Sie unten im Bereich „Tableau Agent“ auf Einstellungen konfigurieren.
3. Überprüfen Sie unter Dashboard F&A, dass die Einstellung Auf diesem Dashboard zeigen aktiviert ist.
    
    ![Tableau Agent-Bereich „Einstellungen konfigurieren“, in dem die Dashboard-F&A-Konfigurationsoptionen für geschäftliche Einstellungen angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. Klicken Sie unter Geschäftliche Einstellungen konfigurieren auf Bearbeiten.
5. Führen Sie im Dialogfeld Geschäftliche Einstellungen der Arbeitsmappe einen der folgenden Schritte aus:
    
    - **Ein Beispiel herunterladen**: Klicken Sie auf den Dropdown-Pfeil neben Datei hochladen, und wählen Sie Beispiel herunterladen aus, um eine Vorlage abzurufen, die zeigt, wie Sie Ihre Einstellungsdatei strukturieren müssen.
    - **Eine Datei hochladen**: Wählen Sie Datei hochladen aus, wählen Sie Ihre .txt- oder .md-Datei aus, und klicken Sie auf „Öffnen“.
    - **Eine Datei herunterladen**: Klicken Sie auf den Dropdown-Pfeil neben Datei hochladen, und wählen Sie Datei herunterladen aus.
    - **Eine vorhandene Datei ersetzen**: Klicken Sie auf Datei hochladen, um die vorhandene Datei zu ersetzen.
    - **Geschäftseinstellungen entfernen**: Klicken Sie auf das Löschsymbol, um die hochgeladene Einstellungsdatei zu löschen.
        
        ![Dialogfeld für geschäftliche Einstellungen einer Arbeitsmappe, in dem hochgeladene geschäftliche Einstellungen mit Fehlern angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. Veröffentlichen Sie Ihr Dashboard, um Ihre hochgeladene Datei in der Arbeitsmappe zu speichern.

### Konfigurieren der Einstellungen für Erkenntnisse

Um die Standardeinstellungen für Dashboard-Erkenntnisse zu ändern, klicken Sie auf Einstellungen konfigurieren unten auf der Seite, um den Bereich Konfigurieren zu öffnen.

**Arbeitsblätter**

In dem Bereich Eingeschlossene Visualisierungen werden alle Arbeitsblätter in dem Dashboard aufgelistet.Deaktivieren Sie das Kontrollkästchen bei jeder Visualisierung, die von dem Feature „Dashboard-Erkenntnisse“ nicht berücksichtigt werden soll.

![Konfigurationsbereich des Tableau Agent-Dashboard-Agenten mit dem Abschnitt „Eingeschlossene Visualisierungen“.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**Typen von Erkenntnissen**

Tableau Agent unterstützt eine Reihe von Erkenntnistypen.Wenn Tableau Pulse in der Tableau Cloud-Site aktiviert ist, sind weitere Erkenntnistypen verfügbar.Nicht alle Erkenntnistypen werden für alle Visualisierungen ausgewertet.So sind zum Beispiel zeitliche Vergleiche nur dann verfügbar, wenn eine fortlaufende Datumsdimension vorhanden ist.

Im Bereich „Erkenntnistypen“ wird aufgelistet, nach welcher deskriptiven Analyse Tableau Agent in den einzelnen Visualisierungen sucht. Wenn Sie nicht möchten, dass eine bestimmte Erkenntnis in der Ausgabe enthalten ist, deaktivieren Sie das Kontrollkästchen für diesen Erkenntnistyp.Durch das Deaktivieren eines Kontrollkästchens wird verhindert, dass dieser Erkenntnistyp für das gesamte Dashboard bewertet wird.Für eine bestimmte Visualisierung können Sie Erkenntnistypen nicht konfigurieren.

![Konfigurationsbereich für Tableau Agent-Dashboard-Erzählungen, der eingeschlossene Erkenntnistypen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_narratives_config_included_insights.png)

Weitere Informationen über die Funktionsweise der einzelnen Erkenntnistypen erhalten Sie, indem Sie auf das Informationssymbol in der Benutzeroberfläche klicken oder den Abschnitt „Dashboard-Erkenntnisse“ in [Tableau Agent für Dashboards](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm) lesen.

### Testen der Ausgabe

Als Dashboard-Autor können Sie Tableau Agent in Dashboards verwenden, während Sie sich in der Erstellungsumgebung befinden.Dies kann nützlich sein, um sicherzustellen, dass ein Dashboard die erwartete Analyse vorlegt und eine klare Datenstory enthält.

Wenn Sie planen, dieses Feature für Ihre Verbraucher zu aktivieren, ist es auch wichtig, die Ausgabe zu testen, um sicherzustellen, dass alles so aussieht, wie es sollte.

## Tipps für optimale Ergebnisse

- Verwenden Sie die Checkliste [Best Practices für Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm), um sicherzustellen, dass Ihre Datenquelle, Arbeitsmappen und Dashboard für Tableau Agent optimiert sind.
- Laden Sie Geschäftseinstellungen hoch, um die Antwortqualität für Dashboard F&A zu verbessern.
- Vermeiden Sie doppelte Feldnamen.Doppelte oder zu ähnliche Feldnamen können Tableau Agent verwirren, sodass der Agent nicht weiß, welches Feld er abfragen soll.Stellen Sie sicher, dass alle Feldnamen eindeutig, unverwechselbar und aussagekräftig sind.
- Vermeiden Sie übermäßig komplexe Dashboards.Am besten eignet sich ein einfaches Gitterdesign.Wenn beispielsweise viele überlappende unverankerte Objekte vorhanden sind, kann Tableau Agent Ihr Dashboard-Layout möglicherweise nicht effektiv verstehen.
- Geben Sie allen Visualisierungen einen Titel.Tableau Agent wird sein Bestes tun, um das Angezeigte zu interpretieren, aber es ist besser, explizit zu sein.
- Relative Datumsangaben: Tableau Agent verarbeitet spezifische Datumsbereiche zuverlässiger als relative Datumsbereiche (wie „letztes Quartal“ oder „dieses Jahr“).Beispiel: Verwenden Sie beim Stellen einer Frage beispielsweise „Umsatz vom 1. April 2026 bis 30. Juni 2026 anzeigen“ oder „Nach Q2 2026 filtern“.
- Diagramme, die mit Manipulationen der zugrunde liegenden Daten erstellt wurden, können irreführende Informationen an das LLM senden.Um die Auswirkungen auf die Verbraucher von Dashboards zu verringern, sollten Sie keine Diagramme mit einbeziehen, die mit diagrammspezifischen Änderungen an den Daten erstellt wurden.
    - So werden beispielsweise Wasserfalldiagramme unter Verwendung eines Gantt-Markierungstyps mit einer negativen Kennzahl erstellt, damit der Balken die richtige Länge hat.Das LLM erhält die negative Kennzahl und wird dann die Richtung der Markierung falsch verstehen.

## Seien Sie der Mensch am Ruder

Wie bei jeder KI ist es wichtig, die Ergebnisse zu überprüfen, die Sie bei der Verwendung von Tableau Agent erhalten.Tableau Agent versucht sein Bestes, Ihre Daten zu verstehen, liegt dabei aber möglicherweise nicht immer richtig.Überprüfen Sie bei der Durchsicht von Erkenntnissen immer die Ausgabe auf Richtigkeit.Denken Sie daran, dass Sie Ihre Daten am besten kennen.

Wenn Tableau Agent etwas falsch macht, können Sie versuchen, Erkenntnisse noch einmal zu erhalten.Sie können außerdem jederzeit Feedback zu den Ergebnissen geben, und zwar mit den Schaltflächen „Daumen hoch“ oder „Daumen runter“, die bei jeder Antwort von Tableau Agent angezeigt werden.

![Tableau Agent zeigt ein anklickbares Symbol für „Daumen hoch“ und „Daumen runter“ an, damit Sie Feedback zu Antworten des Agenten geben können.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_feedback_264.1.png)

### Fehlerbehebung bei Tableau Agent-Ergebnissen

Wenn Tableau Agent etwas falsch macht, reicht es manchmal möglicherweise nicht aus, Feedback zu geben.Wenn Sie Hilfe bei der Untersuchung der Fehlerursache benötigen, macht es Ihnen Tableau Agent ab Version 2026.3.1 leicht, alle technischen Details zusammenzustellen, die Sie möglicherweise brauchen werden, um gemeinsam mit Ihrem Administrator oder einem Tableau-Support-Agenten den Fehler zu finden und zu beheben.

1. Klicken Sie am unteren Rand der Antwort, für die Sie eine Fehlerbehebung durchführen möchten, auf das Symbol Details kopieren![Symbol „Details kopieren“ in Tableau Agent in Dashboards zum Kopieren der Trace-ID für eine Konversationsantwort.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png), um das Popover Details kopieren zu öffnen.
2. Klicken Sie auf Details kopieren.Dadurch wird die Trace-ID für die Sitzung kopiert.Die Trace-ID kann Tableau bei der Fehlerbehebung des Problems helfen.
    
    **Hinweis**: Es wird keine Bestätigungsmeldung angezeigt, dass Sie die Trace-ID kopiert haben, aber sie ist in der Zwischenablage und wartet nur darauf, dass Sie sie in Ihr Dokument einfügen.
    
    ![Popover „Details kopieren“ in Tableau Agent in Dashboards, aus dem Sie die Trace-ID für eine Konversation kopieren können.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. Fügen Sie die Trace-ID in Ihr Dokument ein.

## Einschränkungen für Tableau Agent in Dashboards

Tableau Agent in Dashboards verfügt über die folgenden Einschränkungen:

- **Ebenenübergreifende Kennzahlen**: Kennzahlen können nicht über unterschiedliche Detailgenauigkeitsebenen hinweg verglichen werden (z. B. lokale Kreditbeträge direkt mit einem globalen Durchschnitt vergleichen).
- **Parameterverwendung**: Das Übergeben von Parameterwerten in Abfragen wird derzeit nicht unterstützt.
- **Geschäftsjahrformate**: Geschäftsdatumsangaben, die über standardmäßige Datumseigenschaften festgelegt wurden, erkennt der Agent nicht automatisch.
    - _Problemumgehung_: Erstellen Sie ein berechnetes Feld mit einem Datumsversatz, blenden Sie dann das ursprüngliche Feld aus oder fügen Sie eine detaillierte Beschreibung hinzu (z. B.“_Datumsfeld des Finanzkalenders zur Umsatzrealisierung_“).
- **Namensfilterung**: Spezifische Abfragen wie „Kunden mit dem Nachnamen \[X\]“ schlagen fehl.
    - _Problemumgehung_: Fragen Sie unter Verwendung von „beginnend mit...“ ab oder trennen Sie vollständige Namen in die unterscheidbaren Felder „Kundenvorname“ und „Kundennachname“ auf.
- **Virtuelle Verbindungen**: Derzeit versteht Tableau Agent keine Feldnamen, wenn eine Datenquelle eine virtuelle Verbindung verwendet.Stattdessen wird „fieldNames“ als LUID zurückgegeben, was dazu führt, dass Tableau Agent die falschen Felder auswählt.
- **Benutzerfilter**: Während Tableau Agent die an der Datenquelle angewendeten Benutzerfilter respektiert, beantwortet Tableau Agent in Dashboards keine Fragen, wenn Benutzerfilter auf Arbeitsmappen- oder Ansichtsebene angewendet sind, um Sicherheit und Governance auf Zeilenebene aufrechtzuerhalten.
- **Personalisierung („Meine Daten“)**: Tableau Agent hat keine Ahnung von der Identität des aktuellen Benutzers.Fragen wie „Wie hoch sind meine Umsätze?“ schlagen fehl.
    
    - _Problemumgehung_: Geben Sie explizit den Benutzer an (z. B. „Wie hoch ist der Umsatz für den Verkäufer = Max Mustermann?“).
- **Geschäftliche Einstellungen**: Geschäftliche Einstellungen werden im Bereich „Konfigurationseinstellungen“ in Tableau Desktop nicht unterstützt.Wenn Sie eine Arbeitsmappe per Tableau Desktop veröffentlichen und die in Tableau Cloud vorhandene veröffentlichte Arbeitsmappe geschäftliche Einstellungen enthält, wird die neu aus Tableau Desktop veröffentlichte Version die vorhandenen geschäftlichen Einstellungen überschreiben und entfernen.
    
    - _Problemumgehung_: Verwenden Sie die Webbearbeitung, oder laden Sie vor der Veröffentlichung in Tableau Cloud die geschäftlichen Einstellungen herunter, und laden Sie sie anschließend wieder hoch.
- **Tableau Desktop**: Tableau Agent in Dashboards ist nicht verfügbar, wenn eine Verbindung mit Tableau Server besteht.Sie können Einstellungen für Tableau Agent in Dashboards konfigurieren, wenn Sie mit einer Tableau Cloud-Site mit Tableau Cloud+, Tableau+ oder einer Tableau Cloud-Testversion-Site mit aktiviertem Tableau Agent in Dashboards verbunden sind.Die Funktionen von Tableau Agent in Dashboards zum Abrufen einer Übersicht oder Erkenntnissen oder zum Stellen von Fragen mithilfe von Dashboard-F&A werden nicht unterstützt.