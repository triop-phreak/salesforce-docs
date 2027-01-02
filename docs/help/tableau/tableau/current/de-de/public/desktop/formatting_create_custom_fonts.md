---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23342317d29009c56ee1ad3fef5e63502a757dd951080ffca8cfc15fad345aa1
title: Verwenden benutzerdefinierter Schriftarten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0823546ef50a9b77e7f85a955d7c8be5d3e87bf1273f9ef35abe977ede1c3e81
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden benutzerdefinierter Schriftarten

Tableau bietet eine Vielzahl an Schriftarten, die Sie in Ihren Visualisierungen verwenden können, einschließlich der eigenen Schriftarten: Tableau. Möglicherweise möchten Sie jedoch eine andere als die bereitgestellten Schriftarten verwenden. So können Sie beispielsweise eine Schriftart verwenden, die einzigartig für die Marke Ihres Unternehmens ist.

Zur Verwendung einer benutzerdefinierten Schriftart in Tableau müssen Sie sie als Erstes auf den Computern installieren, auf dem Tableau ausgeführt wird. Dies schließt Tableau Desktop und, sofern Sie in Tableau Server veröffentlichen, jeden Computer, auf dem Tableau Server ausgeführt wird, ein.

> [!IMPORTANT]
> 
> **Wichtig**: Wenn eine in Tableau Desktop festgelegte Schriftart nicht ebenfalls auf allen Netzknoten von Tableau Server installiert ist, ersetzt Tableau Server sie durch eine Standard-Schriftart.

Um sicherzustellen, dass Tableau Server die Schriftart richtig wiedergeben kann, vergewissern Sie sich, dass die Schriftart in der Liste enthalten ist, die in den meisten Browsern installiert wird. Diese häufig installierten Schriftarten werden als „websichere“ Schriftarten bezeichnet, wie [hier](https://www.cssfontstack.com/)beschrieben.

**Hinweis:** Wenn Sie eine Arbeitsmappe von Tableau Server herunterladen, werden benutzerdefinierte Schriftarten nicht mit der Arbeitsmappe heruntergeladen.

Weitere Informationen zum Installieren von Schriftarten finden Sie unter folgenden Links:

- [Installieren oder Entfernen einer Schriftart in Windows](https://support.microsoft.com/de-de/kb/314960) (Microsoft Knowledge Base)
- [Mac-Grundlagen: Schriftartenbuch](https://support.apple.com/de-de/HT201749) (Apple-Support)

Nach der Installation der Schriftart wird sie im Bereich "Formatierung“ in Tableau Desktop angezeigt. Dort können Sie die Schriftart auf Arbeitsmappen- oder Arbeitsblattebene ändern. Nähere Details dazu finden Sie im Abschnitt [Formatieren auf Arbeitsmappenebene](https://help.tableau.com/current/public/desktop/de-de/formatting_workbook.htm), [Formatieren auf Arbeitsblattebene](https://help.tableau.com/current/public/desktop/de-de/formatting_worksheet.htm) und [Formatieren von Text und Zahlen](https://help.tableau.com/current/public/desktop/de-de/formatting_specific.htm).

## Veröffentlichen von benutzerdefinierten Schriftarten

Das korrekte Veröffentlichen einer Arbeitsmappe mit einer benutzerdefinierten Schriftart hängt davon ab, wie der Autor und die veröffentlichte Arbeitsmappe zusammenwirken.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/Font_Flow_2.png" alt="Ein Diagramm, das die Verbindungen zwischen einem Server, einem Desktop, einem Connector und Tableau veranschaulicht."></p></td><td><h4>Veröffentlichen eines Workflows mit benutzerdefinierten Schriftarten</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p>Arbeitsmappe wird in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> erstellt.</p><p><span class="uicontrol">oder</span></p></li><li value="2"><p>Arbeitsmappe wird mithilfe der Webdokumentenerstellung erzeugt.</p></li></ol><p><span class="uicontrol">dann</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>Arbeitsmappe wird auf  Tableau Server veröffentlicht.</p><p><span class="uicontrol">oder</span></p></li><li value="4"><p>Arbeitsmappe wird in Tableau Cloud veröffentlicht.</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>Wenn</h4></td><td><h4>Dann</h4></td></tr><tr><td><p><span class="uicontrol">A</span> – Die Arbeitsmappe wird in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> erstellt.</p></td><td><p>Sie können jede auf Ihrem Computer installierte Schriftart in der Arbeitsmappe verwenden.</p></td></tr><tr><td><p><span class="uicontrol">B</span> – Die Arbeitsmappe wird mit der Webdokumentenerstellung erstellt.</p></td><td><p>Nur auf dem Tableau Server oder in Tableau Cloud installierte Schriftarten sind bei der Formatierung Ihres Textes funktionsfähig.</p></td></tr><tr><td><p><span class="uicontrol">C</span> – Die Arbeitsmappe wird auf Tableau Server veröffentlicht.</p></td><td><p>Jede benutzerdefinierte Schriftart muss auf allen Serverknoten installiert sein.</p><p>Wenn die Schriftart nicht auf Tableau Server installiert ist, wird die nicht installierte Schriftart bei der Veröffentlichung durch eine Ersatzschriftart ersetzt.</p></td></tr><tr><td><p><span class="uicontrol">D</span> – Die Arbeitsmappe wird in Tableau Cloud veröffentlicht.</p></td><td><p>Es werden nur Schriftarten angezeigt, die von Tableau Cloud unterstützt werden.</p><p>Alle nicht unterstützten Schriftarten in der Arbeitsmappe werden bei der Veröffentlichung durch eine Ersatzschriftart ersetzt. Eine Liste der unterstützten Schriftarten finden Sie in der <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">Knowledgebase: Schriftarten werden nicht wie erwartet angezeigt.</a></p></td></tr></tbody></table>

### Fehlerbehebung bei benutzerdefinierten Schriften in veröffentlichten Arbeitsmappen

Nach der Veröffentlichung muss jeder Betrachter der veröffentlichten Arbeitsmappe die benutzerdefinierten Schriftarten auf seinem Computer installiert haben. Aus diesem Grund gilt es als Best Practice, Schriftarten entweder auf Tableau-Schriftarten oder websichere Schriftarten zu beschränken.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="problem">Problem</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="mögliche-lösung">Mögliche Lösung</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>Einige Schriftarten werden in der Ansicht korrekt angezeigt, andere nicht.</p></td><td class="BodyD-Column1-Body1">Wenn eine Ansicht viele Markierungen hat, rendert der Server die Markierungen auf der Serverseite und zeigt die Markierungen als statisches Bild an. Dies kann dazu führen, dass einige Schriftarten in der Ansicht inkonsistent mit dem Rest der Ansicht erscheinen. Um dieses Problem zu beheben, reduzieren Sie die Anzahl der Markierungen pro Ansicht.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>Der Zeichenabstand der Schriftart erscheint für verschiedene Betrachter unterschiedlich.</p></td><td class="BodyD-Column1-Body2">Wenn der Betrachter die benutzerdefinierte Schriftart auf seinem Computer installiert hat, wird die Schriftart für ihn korrekt angezeigt. Allerdings verwendet jeder Browser eine etwas andere Methode zur Darstellung von Schriften, so dass leichte optische Unterschiede in den Schriften zwischen verschiedenen Browsern zu erwarten sind.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>Für die Betrachter wird eine andere Schriftart angezeigt.</p></td><td class="BodyA-Column1-Body1">Wenn der Betrachter die benutzerdefinierte Schriftart nicht auf seinem Computer installiert hat, werden alle nicht installierten Schriftarten in der Arbeitsmappe durch eine vom Browser ausgewählte Ersatzschriftart ersetzt.</td></tr></tbody></table>