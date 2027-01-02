---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44316b92d5ea36dbb50f182e39147db91d4604241fce237825bc11f4199bd266
title: Konfigurieren einer Tableau View Lightning-Webkomponente
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/lwc_tableau_view.md
canonical_url: https://help.tableau.com/current/online/de-de/lwc_tableau_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd5f6ac217e72ba9b0cbe854b55bd12cd3894d854d6b957f8c624f01f0e9511b
description: Configure a Tableau View Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren einer Tableau View Lightning-Webkomponente

Die Tableau View Lightning-Webkomponente (Lightning Web Component, LWC) ermöglicht es Salesforce-Kunden, eingebettete Tableau Ansichten per Drag-and-Drop aus Tableau Cloud oder Tableau Server auf Salesforce Lightning-Seiten zu ziehen. Tableau View LWC unterstützt das Einbetten auf App-, Home- und Record-Seiten sowie Experience Cloud-Seiten.

Anweisungen zum Aktivieren einer Tableau Lightning-Webkomponente, Hinzufügen einer vertrauenswürdigen URL, Einrichten von nahtloser Authentifizierung und Hostzuordnung sowie zum Hinzufügen einer Komponente zu einer Lightning-Seite finden Sie unter [Konfigurieren von Tableau Lightning-Webkomponenten](https://help.tableau.com/current/online/de-de/lwc_seamless_auth.htm).

Wenn Sie Ihrer Lightning-Seite eine Tableau View Lightning-Webkomponente hinzugefügt haben, konfigurieren Sie die Komponentenfelder.

KomponentenfeldBeschreibung<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Komponentenfeld</strong></td><td><strong>Beschreibung</strong></td></tr><tr><td>URL für die Tableau-Ansicht</td><td><p>Dieses Feld ist erforderlich. Geben Sie die URL für die Tableau-Ansicht ein, die Sie einbetten möchten.</p><p>Um die URL zu finden, öffnen Sie eine neue Registerkarte und suchen Sie die Tableau-Ansicht, die Sie einbetten möchten. Wählen Sie <span class="uicontrol">Teilen</span> und dann <span class="uicontrol">Link kopieren</span> aus.</p><p><strong>Hinweis</strong>: Die URL muss für eine Ansicht bestimmt sein, nicht für eine Arbeitsmappe.</p></td></tr><tr><td>SSO aktivieren</td><td>Das Aktivieren dieses Kontrollkästchens ist erforderlich, wenn Sie Token-basierte Authentifizierung verwenden.</td></tr><tr><td>Site-ID</td><td>Dieses Feld ist für nahtlose Authentifizierung erforderlich, wenn für die im Feld <span class="uicontrol">Tableau-Ansicht</span> verwendete URL keine Hostzuordnung angegeben ist. Wenn für die Tableau-Site eine Hostzuordnung vorhanden ist, wird der Inhalt dieses Felds ignoriert.</td></tr><tr><td>Registerkarten anzeigen</td><td>Aktivieren Sie das Kontrollkästchen, wenn Sie Registerkarten anzeigen möchten.</td></tr><tr><td>Symbolleiste anzeigen</td><td>Aktivieren Sie das Kontrollkästchen, wenn Sie die Symbolleiste anzeigen möchten.</td></tr><tr><td>Höhe</td><td>Die Höhe in Pixel.</td></tr><tr><td>Benutzerdefinierte Abfrageparameter</td><td>Wird zum Hinzufügen benutzerdefinierter Parameter und zum statischen Filtern der Ansicht verwendet. Eingabe in der Form FieldName=FieldValue (z.&nbsp;B. Manufacturer=3M oder Region=North).</td></tr><tr><td>UAF-Definitionsnamen</td><td><strong>App-, Home- und Record-Seiten</strong><p>Wählen Sie aus UAF-Anspruchsdefinitionen aus, die in den Tableau-UAF-Anspruchsdefinitions-Einstellungen konfiguriert sind.</p><p>So fügen Sie eine Definition hinzu:</p><ol><li value="1"><p>Wählen Sie <span class="uicontrol">Auswählen…</span> aus.</p></li><li value="2"><p>Verwenden Sie die Pfeile, um verfügbare Definitionen in das Feld <span class="uicontrol">Ausgewählt</span> zu verschieben.</p></li><li value="3"><p>Wählen Sie <span class="uicontrol">OK</span> aus.</p></li></ol><p><strong>Experience Cloud-Seiten</strong></p><p>Geben Sie eine kommagetrennte Liste mit Namen von UAF-Anspruchs-Definitionen ein. Um Definitionsnamen zu kopieren, navigieren Sie in der Salesforce-App auf die Einrichtungsseite <span class="uicontrol">Tableau UAF Claims Definition</span> (Definition von Tableau UAF-Ansprüchen) und wählen Sie <span class="uicontrol">Copy</span> (Kopieren) aus.</p></td></tr><tr><td>Debug-Modus</td><td>Aktivieren Sie das Kontrollkästchen, um den Debug-Modus zu aktivieren.</td></tr><tr><td>Aktualisierung erzwingen (Umschalter)</td><td>Bei der Fehlerbehebung können Sie dieses Kontrollkästchen umschalten, um nur diese Komponente zu aktualisieren, anstatt den gesamten Lightning-Anwendungsgenerator oder alle Komponenten auf der Lightning-Seite zu aktualisieren.</td></tr><tr><td>Komponentensichtbarkeit festlegen: Filter</td><td><p>Erstellen Sie Filter, um anzugeben, wann die Komponente angezeigt werden soll. So können Sie beispielsweise nach einem bestimmten Benutzer, Geräteformfaktor oder Berechtigungen filtern.</p><p>So fügen Sie einen Filter hinzu:</p><ol><li value="1">Wählen Sie <span class="uicontrol">Filter hinzufügen</span> aus.</li><li value="2">Klicken Sie auf <span class="uicontrol">Auswählen</span>, um ein Feld auszuwählen, nach dem gefiltert werden soll.</li><li value="3">Vervollständigen Sie Ihre Auswahl und wählen Sie dann <span class="uicontrol">Fertig</span> aus.</li><li value="4">Klicken Sie auf <span class="uicontrol">Fertig</span>, um Ihren Filter zu speichern.</li></ol><p><strong>Wichtig</strong>: Sie müssen die Feldnamen so eingeben, wie sie in der Datenquelle definiert sind. Wenn die Datenquelle beispielsweise auf Englisch ist, die Datenquellenfelder für einen Benutzer jedoch ins Japanische übersetzt werden, muss der Benutzer den ursprünglichen englischen Feldnamen eingeben.</p></td></tr></tbody></table>

### Felder, die nur auf Datensatzseiten verfügbar sind

Die folgenden Felder ermöglichen die dynamische Filterung nach bis zu zwei Feldern. So können Sie mithilfe des Kontrollkästchens beispielsweise nach „Konto- ID“ und mithilfe der erweiterten Filter nach „Bundesland/Kanton“ filtern.

KomponentenfeldBeschreibung

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Komponentenfeld</strong></td><td><strong>Beschreibung</strong></td></tr><tr><td>Nach Datensatz- ID filtern</td><td>Wird zur dynamischen Filterung der Ansicht anhand der Datensatz- ID verwendet. Der Feldname in der Datenquelle für die Ansicht muss mit dem Format „Datensatztyp-ID“ übereinstimmen, wobei auch die Groß-/Kleinschreibung zu beachten ist. Wenn zum Beispiel die Lightning-Seite für Kontodatensätze vorgesehen ist, muss das Feld in der Ansicht „Konto- ID“ heißen.</td></tr><tr><td>Name des dynamischen Filters in Tableau</td><td>Wird zur dynamischen Filterung anhand eines bestimmten Feldes des aktuellen Datensatzes verwendet. Geben Sie den Namen des Feldes in der Datenquelle für die Ansicht ein.</td></tr><tr><td>Dynamischer Filterwert in Salesforce</td><td>Wird zur dynamischen Filterung anhand eines bestimmten Feldes des aktuellen Datensatzes verwendet. Wählen Sie das entsprechende Feld im Salesforce-Datensatz aus.</td></tr></tbody></table>

## Fehlerbehebung bei Tableau View-Komponenten

Klicken Sie auf der Seite, die die Tableau View Lightning-Webkomponente enthält, auf das Zahnradsymbol und wählen Sie dann Seite bearbeiten aus.

1. Klicken Sie auf die Tableau View Lightning-Webkomponente, um den Eigenschafteneditor zu öffnen.
2. Prüfen Sie, ob das Feld **URL für die Tableau-Ansicht** eine gültige URL für eine Tableau-Ansicht (nicht für eine Arbeitsmappe) enthält. Öffnen Sie das Dialogfenster Teilen für eine Tableau-Ansicht und wählen Sie dann Link kopieren aus.
3. Das Kontrollkästchen für SSO aktivieren muss aktiviert sein.
4. Überprüfen Sie das Feld Site-ID, wenn für diese Site keine Hostzuordnung gespeichert wurde. **Hinweis**: Wenn für die Site eine Hostzuordnung definiert ist, wird das Feld „Site-ID“ ignoriert.

- Für Tableau Cloud muss das Feld mit der Site-ID ausgefüllt werden, die aus dem Dialogfeld „Teilen“ der eingebetteten Tableau-Ansicht kopiert wurde.
- Für Tableau Server muss das Feld leer sein.

Weitere Informationen zur Tableau Lightning-Webkomponente und zu nahtloser Authentifizierung finden Sie unter [Konfigurieren von Tableau Lightning-Webkomponenten](https://help.tableau.com/current/online/de-de/lwc_seamless_auth.htm).