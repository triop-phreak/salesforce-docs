---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a276884b2563a1f6d212d86f55c61c487debe2828aba916ad136be348735c1b
title: Verwalten von Webinhalten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/qs_content_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66112babc8c48d50956a8dd787158751836b94021944b1d392e99b03b7a124c5
description: Manage web content by editing descriptions and moving or renaming items.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Webinhalten

Verwenden Sie die in diesem Thema beschriebenen Optionen, um Elementbeschreibungen zu bearbeiten oder Aktionen wie das Verschieben oder Umbenennen von Elementen auf Ihrer Tableau-Seite durchzuführen. Die verfügbaren Optionen basieren auf Ihrer Site-spezifischen Rolle und Ihren Berechtigungen.

**Hinweis:** Wenn Tableau Catalog auf Ihrer Site aktiviert ist, können Sie Beschreibungen zu Feldern auf einer veröffentlichten Datenquellenseite hinzufügen. Sie können auch auf externe Assets (Datenbanken und Tabellen) zugreifen. Einige der Optionen für externe Assets unterscheiden sich von den Optionen für Tableau-Inhalte (Projekt, Arbeitsmappen, Ansichten, Datenquellen, Datenrollen und Schemata).

Tableau Catalog ist als Teil von Datenmanagement für Tableau Server und Tableau Cloud erhältlich. Weitere Informationen finden Sie unter "Über Tableau Catalog" in der [Tableau Server-](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm) oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

## Zugriffsoptionen

Am oberen Rand der Seite für jedes Element wird der Name des Elements und der Eigentümer oder Kontakt angezeigt. Auf einigen Seiten werden möglicherweise zusätzliche Informationen angezeigt, z. B. eine Beschreibung des Elements oder das Datum, an dem das Element zuletzt geändert wurde.

![Inhaltsoptionen](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_menus.png)

Sie können die Symbole neben dem Elementnamen verwenden, um:

- **A** – das Element zu Ihren [Favoriten](https://help.tableau.com/current/pro/desktop/de-de/favorites.htm) hinzufügen.
- **B** – die Details über das Element anzeigen.
- **C** – für das Element [Aktionen durchführen](#ContentActions).

## Hinzufügen oder Bearbeiten von Beschreibungen

Beschreibungen erleichtern es jedem in Ihrem Unternehmen, die richtigen Artikel zu finden. Wenn Sie einen Artikel besitzen oder über die entsprechenden Berechtigungen verfügen, können Sie die Beschreibung des Artikels bearbeiten.

### Beschreiben Sie Projekte, Arbeitsmappen und Datenquellen

1. Wählen Sie im Navigationsbereich die Option Durchsuchen.
2. Navigieren Sie zu dem Projekt, der Arbeitsmappe oder der Datenquelle, die Sie beschreiben möchten.
3. Klicken Sie auf das Symbol "Details“ ![i-Symbol](/tableau/current/de-de/pro/desktop/de-de/Img/i_icon.png).
4. Klicken Sie rechts neben Überauf Bearbeiten.
5. Geben Sie eine Beschreibung in das Feld Über ein. Sie können den Text in einer Nachricht fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen, klicken Sie unter dem Textfeld auf Formatierungshinweise anzeigen.
6. Klicken Sie auf Speichern.

![Projektbeschreibung](/tableau/current/de-de/pro/desktop/de-de/Img/description_project.png)

Seit der Tableau Cloud-Version vom Juni 2024 können Sie sich von der generativen KI, wenn sowohl Tableau Catalog als auch KI in Tableau aktiviert sind, Beschreibungen von Arbeitsmappen und Datenquellen erstellen lassen. Weitere Informationen finden Sie unter [Verwenden von KI zum Erstellen von Beschreibungen von Arbeitsmappen, Datenquellen und Tabellen](#gen-ai-description).

### Beschreiben von Metriken, Datenrollen, "Frag die Daten"-Linsen und Sammlungen

1. Wählen Sie im Navigationsbereich die Option Durchsuchen.
2. Navigieren Sie zu dem Inhalt, den Sie beschreiben möchten.
3. Für Metriken und Datenrollen fahren Sie mit der Maus über die Kopfzeile Beschreibung und klicken Sie an beliebiger Stelle auf den grauen Hintergrund, der angezeigt wird. (Das alte Metrikfeature wurde im Februar 2024 für Tableau Cloud und in Tableau Server in der Version 2024.2 eingestellt. Weitere Informationen finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm).)
    
    ![Kennzahlbeschreibung](/tableau/current/de-de/pro/desktop/de-de/Img/description_metric.png)
    
    Bei Linsen und Sammlungen fahren Sie mit der Maus über den Beschreibungstext und klicken Sie an beliebiger Stelle auf den grauen Hintergrund.
    
    ![Sammlungsbeschreibung](/tableau/current/de-de/pro/desktop/de-de/Img/collections_description.png)
4. Geben Sie eine Beschreibung ein, und klicken Sie dann auf Speichern.

### Schemata beschreiben

1. Wählen Sie im Navigationsbereich die Option Durchsuchen.
2. Wählen Sie im Dropdown-Menü Alle Schemata aus.
3. Wählen Sie in der Spalte Name das Schema aus, welches Sie beschreiben möchten.
4. Klicken Sie auf der Registerkarte Übersicht auf das Bearbeitungssymbol neben Beschreibung.
5. Geben Sie eine Beschreibung ein. Sie können den Text in einer Nachricht fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen, klicken Sie unter dem Textfeld auf Formatierungshinweise anzeigen.
6. Klicken Sie auf Speichern.

![Schemabeschreibung](/tableau/current/de-de/pro/desktop/de-de/Img/description_flow.png)

### Beschreiben von Datenbanken und Tabellen (verfügbar, wenn Tableau Catalog aktiviert ist)

1. Wählen Sie im Navigationsbereich die Option Externe Assets aus.
2. Wählen Sie Datenbanken und Dateien oder Tabellen und Objekte aus.
3. Wählen Sie in der Spalte Name das Asset aus, welches Sie beschreiben möchten.
4. Wählen Sie im Dropdown-Menü „Aktionen“ (…) rechts neben dem Asset-Namen Beschreibung bearbeiten aus.
    
    ![So öffnen Sie das Dialogfeld "Beschreibung bearbeiten"](/tableau/current/de-de/pro/desktop/de-de/Img/description_database.png)
5. Geben Sie im Dialogfeld Beschreibung bearbeiten eine Beschreibung ein. Sie können den Text fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen, klicken Sie unter dem Textfeld auf Formatierungsleitfaden.
6. Klicken Sie auf Speichern. Es kann etwas dauern, bis Ihre Änderung angezeigt wird.

Seit der Tableau Cloud-Version vom Juni 2024 können Sie sich von der generativen KI, wenn sowohl Tableau Catalog als auch KI in Tableau aktiviert sind, Beschreibungen von Tabellen erstellen lassen. Weitere Informationen finden Sie unter [Verwenden von KI zum Erstellen von Beschreibungen von Arbeitsmappen, Datenquellen und Tabellen](#gen-ai-description).

### Beschreiben von Tabellenspalten (verfügbar, wenn Tableau Catalog aktiviert ist)

1. Wählen Sie im Navigationsbereich die Option Externe Assets aus.
2. Wählen Sie Datenbanken und Dateien oder Tabellen und Objekte aus.
3. Wählen Sie aus der Liste den Namen des Assets mit der zu beschreibenden Spalte aus.
4. Wählen Sie auf der Tabellenseite unter Spaltenden Namen der Spalte aus.
5. Wählen Sie im Dialogfeld Spaltendetails das Bearbeitungssymbol rechts neben Beschreibung aus.
    
    ![So öffnen Sie das Dialogfeld "Spaltenbeschreibung"](/tableau/current/de-de/pro/desktop/de-de/Img/cat_col_description.png)
6. Geben Sie eine Beschreibung in das Feld Beschreibung ein. Sie können den Text in einer Nachricht fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen, klicken Sie unter dem Textfeld auf Formatierungsleitfaden.
7. Klicken Sie auf Speichern.

Wenn Sie die Beschreibung hinzufügen, kann es etwas dauern, bis Ihre Änderung angezeigt wird. Nach der Anwendung der Beschreibung können Sie sie in der Spalte Beschreibung auf der Registerkarte Verzweigung der Tabellenseite sehen.

### Beschreiben von Feldern in einer veröffentlichten Datenquelle (verfügbar, wenn Tableau Catalog aktiviert ist)

1. Wählen Sie im Navigationsbereich die Option Durchsuchen.
2. Wählen Sie im Dropdown-Menü Alle Datenquellen aus.
3. Klicken Sie auf den Datenquellennamen, um die Datenquellenseite zu öffnen.
4. Wählen Sie in der Spalte Verzweigung das Feld aus, das Sie beschreiben möchten.
5. Wählen Sie im Dialogfeld Felddetails das Bearbeitungssymbol rechts neben Beschreibung aus.
6. Geben Sie eine Beschreibung in das Feld Beschreibung ein. Sie können den Text in einer Nachricht fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen, klicken Sie unter dem Textfeld auf Formatierungsleitfaden.
7. Klicken Sie auf Speichern.

![Ein Beispiel für die Eingabe einer Feldbeschreibung](/tableau/current/de-de/pro/desktop/de-de/Img/dm_writable_descrip_col.png)

Wenn Sie die Beschreibung hinzufügen, kann es etwas dauern, bis Ihre Änderung angezeigt wird. Nach der Anwendung der Beschreibung können Sie sie in der Spalte Beschreibung auf der Registerkarte Verzweigung der Datenquellenseite sehen. Wenn Sie eine Visualisierung erstellen, können Sie die Beschreibung auf der Registerkarte Daten anzeigen, indem Sie mit der Maus über den Feldnamen fahren.

### Wie Feldbeschreibungen vererbt werden (wenn Tableau Catalog aktiviert ist)

Wenn eine vorgelagerte Beschreibung für ein Feld existiert, das keine lokale Beschreibung hat, erbt dieses Feld die naheliegendste vorgelagerte Beschreibung. Es werden auch Informationen darüber angezeigt, woher die Beschreibung geerbt wurde.

Bei der Webdokumenterstellung auf Tableau Server oder Tableau Cloud werden vererbte Beschreibungen immer angezeigt. In Tableau Desktop werden vererbte Beschreibungen nur angezeigt, wenn Sie mit Tableau Server oder Tableau Cloud verbunden sind.

Hinweis: Vererbte Beschreibungen werden nicht angezeigt, wenn virtuelle Verbindungen in Tableau Desktop oder der Webdokumenterstellung verwendet werden.

![Ein Beispiel für die Vererbung von Beschreibungen in Tableau Desktop und der Webdokumenterstellung](/tableau/current/de-de/pro/desktop/de-de/Img/dm_descrip_inherit_webauthoring.png)

In Tableau Server und Tableau Cloud werden die vererbten Beschreibungen auch auf den Seiten der Verzweigung und in den Datendetailbereichen angezeigt.

![Ein Beispiel für die Vererbung von Beschreibungen auf Verzweigungsseiten](/tableau/current/de-de/pro/desktop/de-de/Img/dm_descrip_inherit_lineage.png)

![Ein Beispiel für die Vererbung von Beschreibungen im Datendetailbereich](/tableau/current/de-de/pro/desktop/de-de/Img/dm_descrip_inherit.png)

Für vererbte Beschreibungen gelten die folgenden Einschränkungen. Sie:

- Werden nicht für berechnete Felder angezeigt.
- Werden nicht unterstützt, wenn Ihre Datenquelle oder Arbeitsmappe mehr als 500 Felder enthält.
- Werden nicht unterstützt, wenn Ihre Datenquelle oder Arbeitsmappe so groß ist, dass bei der Vererbungsabfrage eine Zeitüberschreitung auftritt.

### Verwenden von KI zum Erstellen von Beschreibungen von Arbeitsmappen, Datenquellen und Tabellen

Seit Tableau Cloud Juni 2024 können Sie, wenn sowohl Tableau Catalog als auch KI in Tableau aktiviert sind, von der generativen KI für sich Entwürfe für Arbeitsmappen, Datenquellen und Tabellenbeschreibungen erstellen lassen. Dieses Feature ist nur auf Tableau Cloud verfügbar. Informationen zum Aktivieren von KI in Tableau finden Sie unter [KI in Tableau für Ihre Site aktivieren](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm) in der Tableau Cloud-Produkthilfe.

**Hinweis:** Dieses Feature verwendet generative KI, die auf der Einstein-Vertrauensebene basiert. Ihre Daten bleiben durch Daten- und Datenschutzkontrollen, die nahtlos in das Benutzererlebnis integriert sind, sicher und geschützt. Weitere Informationen finden Sie unter [Einstein-Vertrauensebene](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust_layer.htm).

**Erstellen einer Beschreibung für eine Arbeitsmappe oder Datenquelle mithilfe von KI**

1. Wählen Sie das Menü „Aktionen“ (…) für das Asset aus und dann Beschreibung bearbeiten....
2. Verwenden Sie im Dialogfeld Beschreibung bearbeiten die Schaltfläche Entwurf mit KI, um einen Vorschlag basierend auf Metadaten wie Feldnamen zu generieren. Klicken Sie wiederholt auf die Schaltfläche Entwurf mit KI, um alternative Vorschläge anzuzeigen.
3. Passen Sie den Entwurf bei Bedarf an. Sie können den Text ändern oder ihn fett, unterstrichen oder kursiv formatieren. Sie können auch einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen,wählen Sie unter dem Textfeld Formatierungsleitfaden.
4. Wählen Sie Speichern aus.

![Dialogfeld „Beschreibung bearbeiten“ mit der Schaltfläche „Entwurf mit Einstein“](/tableau/current/de-de/pro/desktop/de-de/Img/catalog-description-draft-with-genai.png)

**Erstellen einer Beschreibung einer Tabelle mithilfe von KI**

1. Wählen Sie im Navigationsbereich die Option Externe Assets aus.
2. Wählen Sie Datenbanken und Dateien oder Tabellen und Objekte aus.
3. Wählen Sie in der Spalte Name die Tabelle aus, die Sie beschreiben möchten.
4. Wählen Sie im Dropdown-Aktionsmenü (…) rechts neben dem Tabellennamen die Option Beschreibung bearbeiten aus.
5. Wählen Sie die Schaltfläche Mit KI entwerfen aus, um basierend auf Metadaten wie Tabellen- und Spaltennamen einen Vorschlag zu generieren. Klicken Sie wiederholt auf die Schaltfläche Entwurf mit KI, um alternative Vorschläge anzuzeigen.
6. Passen Sie den Entwurf bei Bedarf an. Sie können den Text fett, unterstrichen und kursiv formatieren und einen Link oder ein Bild einfügen. Um Tipps zur Textformatierung anzuzeigen, klicken Sie unter dem Textfeld auf Formatierungsleitfaden.
7. Klicken Sie auf Speichern.

## Zugriff auf Inhalte

Um den Inhalt anzuzeigen, dessen Eigentümer Sie sind, klicken Sie oben auf der Seite auf Ihr Profilbild oder Ihre Initialen und dann auf Eigener Content.

![Ihre Optionen](/tableau/current/de-de/pro/desktop/de-de/Img/useracct_menus_content.png)

Auf der Inhaltsseite werden Ihre Benutzerinformationen und der Inhalt angezeigt, den Sie besitzen. Auf dieser Seite können Sie auch auf Ihre Benachrichtigungen, Abonnements und Kontoeinstellungen zugreifen. Weitere Informationen finden Sie unter [Verwalten Ihrer Kontoeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm).

![Ihre Inhaltsseite](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_mypage.png)

Für die Ansichten, die Sie besitzen, können Sie durch Auswahl von **Wer hat diese Ansicht gesehen haben?** sehen, welche Benutzer eine bestimmte Ansicht betrachtet haben.

![Bild von "Wer hat diese Ansicht gesehen?" im Aktionsmenü ausgewählt](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_actions_who.png)

## Aktionen durchführen

Aktivieren Sie die Kontrollkästchen, um Elemente auszuwählen, und klicken Sie dann auf das Dropdown-Menü Aktionen , um auf die für diese Elemente verfügbaren Befehle zuzugreifen.

Wenn Sie keine Berechtigung haben, um eine Aktion an dem ausgewählten Element auszuführen, wird die Aktion deaktiviert. Wenn Sie mehrere Elemente auswählen und keine Berechtigung zum Ausführen einer Aktion für eines der ausgewählten Elemente haben, wird beim Versuch, die Aktion für dieses Element auszuführen, eine Fehlermeldung angezeigt.

![Menü „Aktionen“](/tableau/current/de-de/pro/desktop/de-de/Img/navigate_select_content.png)

**Hinweis:** Für verschiedene Elementtypen stehen unterschiedliche Aktionen zur Verfügung. Wenn Sie mehr als einen Typ auswählen, beispielsweise eine Arbeitsmappe und eine Datenquelle, sind die angezeigten Aktionen auf solche beschränkt, die für beide Typen verfügbar sind.

Rufen Sie das Aktionsmenü für das aktuell geöffnete Element auf, indem Sie auf das .... oben auf der Seite klicken. Dieses Aktionsmenü ist deaktiviert, wenn Sie Kontrollkästchen für andere Elemente auf der Seite aktiviert haben. Verwenden Sie stattdessen das oben gezeigte Aktionsmenü, um aktivierte Elemente zu ändern.

![Zugriff auf Aktion für aktuell geöffneten Inhalt](/tableau/current/de-de/pro/desktop/de-de/Img/mycontent_wkbk_actions.png)

In der Rasteransicht greifen Sie über die untere rechte Ecke eines Miniaturbilds auf das Menü Aktionen zu.

![Zugriff auf Aktionen über Miniaturbild](/tableau/current/de-de/pro/desktop/de-de/Img/actions_content_ellipse_thumb.png)

In der Listenansicht können Sie rechts neben den Inhaltsnamen auf das Aktionsmenü zugreifen.

![Zugriff auf Aktionen aus der Liste](/tableau/current/de-de/pro/desktop/de-de/Img/actions_content_ellipse_list.png)

### Löschen von Inhalten

Um Inhalte löschen zu können, müssen Sie eines der folgenden Kriterien erfüllen:

- Sie haben die Site-spezifische Rolle "Explorer" (kann veröffentlichen) oder "Creator" UND haben die Funktion zum Löschen des Inhalts
- Inhaltsbesitzer sein
- Wenn sich das Element in einem Projekt und nicht im persönlichen Bereich befindet: Sie müssen der Besitzer oder Leiter des Projekts sein, in dem die Inhalte gespeichert sind.

Weitere Informationen zur Interaktion von Berechtigungen und Site-spezifischen Rollen finden Sie unter [Effektive Berechtigungen](https://help.tableau.com/current/server/de-de/permission_effective.htm).

> [!TIP]
> 
> **Tipp:** Vorsicht beim Löschen von Inhalten von Ihrer Site. Der Vorgang kann für alle Arten von Inhalten, mit Ausnahme von Ansichten, nicht rückgängig gemacht werden.

So löschen Sie Inhalte:

1. Wählen Sie im Navigationsbereich die Option Durchsuchen.
2. Navigieren Sie zu dem Inhalt, den Sie löschen möchten.
3. Wählen Sie im Dropdown-Menü „Aktionen“ (…) Löschen aus.

Einige Bereiche Ihrer Site, z. B. Sammlungen, Empfehlungen und externe Assets, enthalten Links oder Verweise auf Elemente. Diese Links oder Verweise wirken sich nicht auf die Elemente selbst aus. Sie können ein Element aus einer Sammlung entfernen oder eine Empfehlung ausblenden, ohne sich Gedanken über das Löschen des ursprünglichen Elements machen zu müssen.

#### Folgen des Löschens von Inhalten

<table class="table--plain"><colgroup><col style="width: 33%;"><col></colgroup><thead><tr><th>Inhaltstyp</th><th>Folge</th></tr></thead><tbody><tr><td>Arbeitsmappen, Metriken, Schemata und Datenrollen</td><td>Der Inhalt wird endgültig gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.</td></tr><tr><td>Ansichten</td><td>Die Ansicht wird von der Site entfernt, Sie können jedoch weiterhin darauf zugreifen, wenn Sie die Arbeitsmappe bearbeiten oder herunterladen. Der Effekt ist derselbe, als ob die Ansicht beim Veröffentlichen ausgeblendet worden wäre. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_howto.htm#show-hide" class="xref">Ein- oder Ausblenden von Blättern</a>.</td></tr><tr><td>Projekte</td><td><p>Das Projekt sowie alle darin befindlichen Tableau-Inhalte werden dauerhaft gelöscht.</p><p>Externe Assets werden in das <span class="uicontrol">Standardprojekt für externe Assets</span> verschoben. (In Tableau Server 2022.3 und früher sind externe Assets irrelevant, da sie sich zunächst nicht in einem Ordner befinden können.)</p></td></tr><tr><td>Sammlungen</td><td>Die Sammlung wird dauerhaft gelöscht, aber die zur Sammlung hinzugefügten Elemente werden nicht gelöscht.</td></tr></tbody></table>