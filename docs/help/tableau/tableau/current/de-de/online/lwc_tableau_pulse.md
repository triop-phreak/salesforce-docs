---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c3de18fce0a53ef6f25bd277e1af1fe8d9dbe6b524ec07a15b5107a00dadeb9
title: Konfigurieren einer Tableau Pulse Lightning-Webkomponente
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/lwc_tableau_pulse.md
canonical_url: https://help.tableau.com/current/online/de-de/lwc_tableau_pulse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acf933db23b7b5fac3f7bbc343c882ccae00bad8ffdb479eed10693c2e2b4130
description: Configure a Tableau Pulse Lightning web component on Salesforce Lightning pages.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren einer Tableau Pulse Lightning-Webkomponente

Die Tableau Pulse Lightning-Webkomponente (Lightning Web Component, LWC) ermöglicht es Salesforce-Kunden, eingebettete Tableau Pulse-Metriken per Drag-and-Drop aus Tableau Cloud auf Salesforce Lightning-Seiten zu ziehen. Tableau Pulse LWC unterstützt das Einbetten auf App-, Home- und Datensatz-Seiten sowie in Experience Cloud und der Salesforce-Dienstprogrammleiste.

Anweisungen zum Aktivieren einer Tableau Lightning-Webkomponente, Hinzufügen einer vertrauenswürdigen URL, Einrichten von nahtloser Authentifizierung und Hostzuordnung sowie zum Hinzufügen einer Komponente zu einer Lightning-Seite finden Sie unter [Konfigurieren von Tableau Lightning-Webkomponenten](https://help.tableau.com/current/online/de-de/lwc_seamless_auth.htm).

Wenn Sie Ihrer Lightning-Seite eine Tableau Pulse Lightning-Webkomponente hinzugefügt haben, konfigurieren Sie die Komponentenfelder.

KomponentenfeldBeschreibung<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Komponentenfeld</strong></td><td><strong>Beschreibung</strong></td></tr><tr><td>Tableau Pulse-URL</td><td>Dieses Feld ist erforderlich. Geben Sie die URL für die Tableau Pulse-Seite oder -Metrik ein, die Sie einbetten möchten.</td></tr><tr><td>Site-ID</td><td>Dieses Feld ist für nahtlose Authentifizierung erforderlich, wenn für die im Feld <strong>Tableau Pulse-URL</strong> verwendete URL keine Hostzuordnung angegeben ist. Wenn für die Tableau-Site eine Hostzuordnung vorhanden ist, wird der Inhalt dieses Felds ignoriert.</td></tr><tr><td>Höhe</td><td>Die Höhe in Pixel. Wenn der Standardwert 0 eingestellt ist, wird die Höhe automatisch angepasst, um optimal zum ausgewählten Layout zu passen.</td></tr><tr><td>Layout</td><td>Bestimmt die Größe und die Detailgenauigkeit der Anzeige. Wählen Sie zwischen „Voll“, „Kompakt“ oder „Mini“.</td></tr><tr><td>UAF-Definitionsnamen</td><td><p><strong>App-, Home- und Record-Seiten</strong></p><p>Wählen Sie aus UAF-Anspruchsdefinitionen aus, die in den Tableau-UAF-Anspruchsdefinitions-Einstellungen konfiguriert sind.</p><p>So fügen Sie eine Definition hinzu:</p><ol><li value="1"><p>Wählen Sie <span class="uicontrol">Auswählen…</span> aus.</p></li><li value="2"><p>Verwenden Sie die Pfeile, um verfügbare Definitionen in das Feld <span class="uicontrol">Ausgewählt</span> zu verschieben.</p></li><li value="3"><p>Wählen Sie <span class="uicontrol">OK</span> aus.</p></li></ol><p><strong>Experience Cloud-Seiten und Salesforce-Dienstprogrammleiste</strong></p><p>Geben Sie eine kommagetrennte Liste mit Namen von UAF-Anspruchs-Definitionen ein. Um Definitionsnamen zu kopieren, navigieren Sie in der Salesforce-App auf die Einrichtungsseite <span class="uicontrol">Tableau UAF Claims Definition</span> (Definition von Tableau UAF-Ansprüchen) und wählen Sie <span class="uicontrol">Copy</span> (Kopieren) aus.</p></td></tr><tr><td>Debug-Modus</td><td>Aktivieren Sie das Kontrollkästchen, um den Debug-Modus zu aktivieren.</td></tr><tr><td>Aktualisierung erzwingen (Umschalter)</td><td>Bei der Fehlerbehebung können Sie dieses Kontrollkästchen umschalten, um nur diese Komponente zu aktualisieren, anstatt den gesamten Lightning-Anwendungsgenerator oder alle Komponenten auf der Lightning-Seite zu aktualisieren.</td></tr><tr><td>Komponentensichtbarkeit festlegen: Filter</td><td><p>Erstellen Sie Filter, um anzugeben, wann die Komponente angezeigt werden soll. So können Sie beispielsweise nach einem bestimmten Benutzer, Geräteformfaktor oder Berechtigungen filtern.</p><p>So fügen Sie einen Filter hinzu:</p><ol><li value="1">Wählen Sie <span class="uicontrol">Filter hinzufügen</span> aus.</li><li value="2">Klicken Sie auf <span class="uicontrol">Auswählen</span>, um ein Feld auszuwählen, nach dem gefiltert werden soll.</li><li value="3">Vervollständigen Sie Ihre Auswahl und wählen Sie dann <span class="uicontrol">Fertig</span> aus.</li><li value="4">Klicken Sie auf <span class="uicontrol">Fertig</span>, um Ihren Filter zu speichern.</li></ol><p><strong>Wichtig</strong>: Sie müssen die Feldnamen so eingeben, wie sie in der Datenquelle definiert sind. Wenn die Datenquelle beispielsweise auf Englisch ist, die Datenquellenfelder für einen Benutzer jedoch ins Japanische übersetzt werden, muss der Benutzer den ursprünglichen englischen Feldnamen eingeben.</p></td></tr><tr><td>Statische Filter</td><td>Fügen Sie der Tableau Pulse-Metrik statische Filter hinzu (z. B. Region=North).</td></tr></tbody></table>

### Felder, die nur auf Datensatzseiten verfügbar sind

Die folgenden Felder ermöglichen die dynamische Filterung nach bis zu zwei Feldern. So können Sie mithilfe des Kontrollkästchens beispielsweise nach „Konto- ID“ und mithilfe der erweiterten Filter nach „Bundesland/Kanton“ filtern.

KomponentenfeldBeschreibung

<table class="table--plain"><colgroup><col></colgroup><colgroup><col></colgroup><tbody><tr><td><strong>Komponentenfeld</strong></td><td><strong>Beschreibung</strong></td></tr><tr><td>Nach Datensatz- ID filtern</td><td>Wird zur dynamischen Filterung der Ansicht anhand der Datensatz- ID verwendet. Der Name des Feldes in der Datenquelle für den Tableau Pulse-Messwert muss mit dem Format „Datensatztyp- ID“ übereinstimmen, wobei auch die Groß-/Kleinschreibung zu beachten ist. Wenn zum Beispiel die Lightning-Seite für Kontodatensätze vorgesehen ist, muss das Feld im Tableau Pulse-Messwert „Konto- ID“ heißen.</td></tr><tr><td>Name des dynamischen Filters in Tableau</td><td>Wird zur dynamischen Filterung anhand eines bestimmten Feldes des aktuellen Datensatzes verwendet. Geben Sie den Namen des Feldes in der Datenquelle für den Tableau Pulse-Messwert ein.</td></tr><tr><td>Dynamischer Filterwert in Salesforce</td><td>Wird zur dynamischen Filterung anhand eines bestimmten Feldes des aktuellen Datensatzes verwendet. Wählen Sie das entsprechende Feld im Salesforce-Datensatz aus.</td></tr></tbody></table>

## Fehlerbehebung für Tableau Pulse-Komponenten

Wählen Sie auf der Seite, die die Tableau Pulse Lightning-Webkomponente enthält, das Zahnradsymbol und klicken Sie dann auf Seite bearbeiten.

1. Klicken Sie auf die Tableau Pulse Lightning-Webkomponente, um den Eigenschafteneditor zu öffnen.
2. Vergewissern Sie sich, dass das Feld **Tableau Pulse-URL** eine gültige URL für eine Tableau Pulse-Seite oder -Metrik enthält.
3. Stellen Sie sicher, dass das Feld **Site-ID** mit der Site-ID für die Tableau-Site aufgefüllt wurde. Um die Site-ID zu finden, öffnen Sie das Dialogfeld „Freigeben“ für die Arbeitsmappe oder Ansicht aus der Tableau-Site.

Weitere Informationen zur Tableau Lightning-Webkomponente und zu nahtloser Authentifizierung finden Sie unter [Konfigurieren von Tableau Lightning-Webkomponenten](https://help.tableau.com/current/online/de-de/lwc_seamless_auth.htm).