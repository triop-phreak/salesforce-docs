---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60ae06a265b6d3f01c3f230981637744055acd0423c2a05696d0345b121dd1da
title: Best Practices für das Entwerfen von zugänglichen Ansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/accessibility_best_practice.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/accessibility_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f3a9435aadcc124a6a25e150463839a3a07691949a6199b99296300ed46dae8
description: Design guidelines for building WCAG 2.2 AA-compliant Tableau views using color, titles, captions, and layout.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Best Practices für das Entwerfen von zugänglichen Ansichten

Sie haben eine aussagekräftige Ansicht erstellt und möchten sie barrierefrei gestalten, um sicherzustellen, dass alle Benutzer Ihre Daten sehen und verstehen können.

Tableau unterstützt mehrere Steuerelemente zum Erstellen barrierefreier Ansichten. Diese Kontrollen entsprechen den Anforderungen von US Section 508 und den Web Content Accessibility Guidelines (WCAG 2.2 AA). Stellen Sie sicher, dass von Tableau Cloud oder Tableau Server freigegebene Inhalte den Schritten unter [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm) und den folgenden WCAG 2.2 AA-Prinzipien entsprechen:

- **Wahrnehmbarkeit** – Informationen und Bestandteile der Benutzeroberfläche müssen den Benutzern so präsentiert werden, dass diese sie wahrnehmen können. Ziehen Sie Textalternativen und alternative Möglichkeiten zur Präsentation von Inhalten in Betracht.
- **Bedienbarkeit** – Benutzer müssen über die verschiedenen verwendeten Geräte oder Methoden auf die Komponenten der Benutzeroberfläche und die Navigation zugreifen können, um mit der Ansicht zu interagieren.
- **Verständlichkeit** – die Informationen in der Ansicht müssen für Ihre Benutzer verständlich sein. Verwenden Sie beispielsweise für die verschiedenen Elemente in Ihrer Ansicht Namen und Beschriftungen, die sich deutlich voneinander unterscheiden.

Setzen Sie die in diesem Artikel und unter [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm) beschriebenen Best Practices um, um Ansichten zu erstellen, die nach dem Veröffentlichen auf Tableau Server oder in Tableau Cloud für alle Benutzer zugänglich sind.

## Halten Sie es einfach

**WCAG 2.1 AA-Prinzip:** Verständlichkeit

Es kann vorkommen, dass Sie mit einer Ansicht eine große Anzahl von Informationen darstellen möchten. Komplexe Ansichten können jedoch zu Verständnis- und anderen Problemen führen, wenn Benutzer auf einen Screenreader oder auf die Tastaturnavigation angewiesen sind. Die nachstehenden Richtlinien helfen Ihnen, alle gewünschten Informationen zu kommunizieren, ohne Benutzer mit einer zu informationsreichen Ansicht zu überfordern.

- Aggregieren Sie Ihre Daten, wo immer dies möglich ist, um die Anzahl der angezeigten Markierungen zu reduzieren. Das Anzeigen von mehr als 1000 Markierungen in einer Ansicht kann außerdem dazu führen, dass die Ansicht vom Server und nicht im Browser gerendert wird. Diese vom Server gerenderten Ansichten werden in Bezug auf die WCAG-Konformität noch nicht unterstützt.
    
    Benutzer haben außerdem Zugriff auf die Seite Daten anzeigen (standardmäßig aktiviert), um die Markierungen in den zugrunde liegenden Daten zu prüfen, oder können die Daten von dieser Seite in eine barrierefreie Anwendung herunterladen und auf diese Art anzeigen.
    
    **Beispiel**: In diesem Beispiel werden zwei verschiedene Balkendiagrammansichten gezeigt, um den Unterschied zwischen einer detaillierten und einer aggregierten Ansicht zu veranschaulichen.
    
    <table><tbody><tr><th style="text-align: left;">Nicht leicht zugänglich – zu viele Markierungen</th><th style="text-align: left;">Leichter zugänglich – aggregierte Ansicht</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/notaccessible_5000marks.png" alt="Säulendiagramm mit 5.000 Markierungen"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/accessibilitycompliant_aggregated.png" alt="Säulendiagramm mit Textbeschriftungen und weniger Markierungen"></td></tr><tr><td><ul><li><p>Durch so viele Details wird die Ansicht schwerer verständlich.</p></li><li><p>Die Ansicht enthält über 5000 Markierungen und nicht genügend Text, um anzugeben, was die unterschiedlichen Markierungen darstellen.</p></li><li><p>Für Benutzer, die auf einen Screenreader angewiesen sind, gestaltet sich die Verwendung zu schwierig.</p></li></ul></td><td><ul><li><p>In diesem Beispiel wird die gleiche Ansicht gezeigt, wobei die Daten allerdings auf einer höheren Ebene aggregiert sind.</p></li><li><p>Die wichtigsten Datenpunkte sind immer noch vorhanden, können jetzt aber von Benutzern leichter gelesen und verstanden werden.</p></li><li><p>Die Anzahl der Markierungen wurde von über 5000 auf etwa 20 reduziert.</p></li><li><p>Benutzer können die zugrunde liegenden Details der Markierungen immer noch lesen, indem sie den Fokus auf die Ansicht setzen und die <span class="uicontrol">Eingabetaste</span> drücken, um die Seite <span class="uicontrol">Daten anzeigen</span> aufzurufen.</p></li></ul></td></tr></tbody></table>
- Sie können einfache grafische Elemente wie Balken- oder Liniendiagramme verwenden, die Ihnen die Verwendung von Text, Farbe und Formen ermöglichen, um der Ansicht weitere Kontextinformationen hinzuzufügen.
- Beschränken Sie sich bei den Markierungen auf diejenigen, bei denen die wichtigsten Datenpunkte hervorgehoben werden.

Informationen und Beispiele für die Erstellung dieses Ansichtstyps finden Sie im Abschnitt [Halten Sie es einfach](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm#SimpleAggregated) unter [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm).

## Titel und Überschriften

**WCAG 2.1 AA-Prinzip:** Wahrnehmbarkeit, Verständlichkeit

Wenn Sie hilfreiche Textbeschreibungen in Titeln und Überschriften verwenden, erhalten Benutzer, die auf unterstützende Technologien zurückgreifen, mehr Kontextinformationen und somit ein besseres Verständnis der Daten in Ihrer Ansicht. Berücksichtigen Sie die folgenden Richtlinien, um die visuelle Funktionsweise von Tableau anzupassen, sodass die Anforderungen aller Ihrer Benutzer erfüllt werden.

- Stellen Sie sich Ihre Ansichten als Ergänzung zu dem Text vor, den Sie zur Beschreibung verwenden.
- Verwenden Sie Text in Titeln und Überschriften, um Ihre Visualisierungen und deren Inhalte zu beschreiben.
- Verwenden Sie eine einfache und verständliche Sprache. Vermeiden Sie Jargon, Akronyme oder Abkürzungen.
- Integrieren Sie keine Wörter wie "Bild von" oder "Bild von" in Ihren Textbeschreibungen, da Screenreader diese Informationen manchmal bereits automatisch enthalten.
- Vermeiden Sie die durchgängige Verwendung von Großbuchstaben (beispielsweise in Überschriften oder Titeln), da diese Schreibweise schwer lesbar ist.
    
    **Beispiel:** In diesem Beispiel werden zwei unterschiedliche Balkendiagramme gezeigt. In dem einen Beispiel wird sehr wenig Text verwendet, in dem anderen wurden Titel und Überschriften als zusätzliche Kontextinformationen hinzugefügt.
    
    <table><tbody><tr><th style="text-align: left;">Nicht leicht zugänglich&nbsp;– zu wenig Text</th><th style="text-align: left;">Leichter zugänglich – zusätzliche Kontextinformationen durch beschreibenden Text</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/accessibility_NoTitlesandCaptions.png" alt="Säulendiagramm mit minimalem Text"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/accessibility_MoreTitlesandCaptions.png" alt="Säulendiagramm mit hinzugefügten Titeln und Bildunterschriften"></td></tr><tr><td><ul><li><p>Ein Titel, der aus nur einem Wort besteht, ist nicht aussagekräftig genug.</p></li><li><p>Die Markierungen werden durch Farbe und Größe unterschieden. Ohne zusätzlichen Text kann der Kontext dieser Markierungen jedoch schwer verständlich sein.</p></li><li><p>Diese Ansicht enthält weder eine Überschrift noch erklärenden Text zur Erläuterung.</p></li></ul></td><td><ul><li><p>In diesem Beispiel wird die gleiche Ansicht gezeigt, jedoch mit zusätzlichem erklärenden Text im Titel und in der Überschrift.</p></li><li><p>Die gleiche Kontrastfarbenskala und die gleichen Größenunterschiede werden verwendet. Den Balkenmarkierungen wurden jedoch Beschriftungen hinzugefügt, um zusätzliche Kontextinformationen bereitzustellen.</p></li></ul></td></tr></tbody></table>

Informationen und Beispiele zum Erstellen einer Ansicht, die mehr Text enthält und somit mehr Kontextinformationen bietet, finden Sie im Abschnitt [Anzeigen von zusätzlichem hilfreichen Text](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm#UseText) unter [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm).

## Zusätzlicher Text

**WCAG 2.1 AA-Prinzip:** Wahrnehmbarkeit, Verständlichkeit

Wenn Sie zusätzlich zu Titeln und Überschriften auch Text hinzufügen, können Benutzer den Kontext der Ansicht besser verstehen. Außerdem können Sie so die Beziehung zwischen den unterschiedlichen Steuerelementen (wie z. B. Legenden und Filtern) und den Daten beschreiben.

Nutzen Sie die diese Richtlinien für das Hinzufügen von zusätzlichem Text:

- Verwenden Sie Text in Überschriften zu Legenden oder Filtern, um das jeweilige Steuerelement und dessen Funktion zu beschreiben. Sie können außerdem Textbereiche in einem Dashboard einsetzen, um Ihre Visualisierungen mit Kontext zu erweitern, der weitere Informationen zu den von Ihnen dargestellten Elementen bereitstellt.
- Fügen Sie alternativen Text (Alt-Text) zu Visualisierungen hinzu. Seit Tableau 23.1 wird Alt-Text für Visualisierungen automatisch erstellt. Ab Tableau 23.2 können Sie den automatisch generierten Alternativtext bearbeiten, um für Ihre Leser wichtigen Kontext hinzuzufügen.
- Beziehen Sie sich, sofern möglich, anhand der entsprechenden Beschriftung auf Steuerelemente. Wenn Sie beispielsweise die Beschriftung für eine Legende von **Unterkategorie** in **Farbschlüssel für Produkttyp** ändern, ist es für Benutzer einfacher, die Beziehung zwischen den Steuerelementen und den Daten zu verstehen.
- Wenn Sie Ihrer Ansicht Text für einen Link hinzufügen, verwenden Sie Text, der Benutzern das Ziel des Links erläutert. Verwenden Sie beispielsweise Linktext wie "Statistische Werte für die globale Erwärmung von 1990 bis 2020". Vermeiden Sie Ausdrücke wie "Hier klicken", "Mehr dazu" oder "Weitere Informationen". Der Linktext in diesen Beispielen ist zu allgemein und kann Benutzer verwirren.
- **Beispiel:** Im folgenden Beispiel werden zwei Blasendiagramme gezeigt. Eine Ansicht verwendet nur den Text, der bei ihrer Erstellen standardmäßig angezeigt wird, und die andere Ansicht enthält zusätzlichen Text, der der gesamten Ansicht mehr Kontext verleiht, sodass ihre Bedeutung klarer wird.
    
    <table><tbody><tr><th style="text-align: left;">Nicht leicht zugänglich&nbsp;– zu wenig Text</th><th style="text-align: left;">Leichter zugänglich – zusätzlicher erklärender Text</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/accessibility_no_text1.png" alt="Blasendiagramm mit sehr wenig Text"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/access_helptextbulbblechart1.png" alt="Blasendiagramm mit Titel, Bildunterschriften und mehr Text"></td></tr><tr><td><ul><li><p>Diese Ansicht enthält nur den Standardtext für den Blatttitel und die Standardbeschriftungen für die Filter und Legenden.</p></li><li><p>Die Markierungen unterscheiden sich nur durch Größe und Farbe.</p></li><li><p>Die Ansicht enthält weder eine Überschrift noch anderen erklärenden Text für mehr Kontextinformationen.</p></li></ul></td><td><ul><li><p>In diesem Beispiel wird die gleiche Ansicht gezeigt, es ist jedoch zusätzlicher erklärender Text enthalten.</p></li><li><p>Zusätzlicher Text wurde dem Titel und der Überschrift hinzugefügt, um die Beziehung der Markierungen zu erläutern und zusätzliche Kontextinformationen zum Inhalt der Ansicht zu bieten.</p></li><li><p>Die Markierungen wurden mit den Gewinnzahlen beschriftet, sodass Benutzer beim Verständnis der Informationen nicht auf die Farbe angewiesen sind.</p></li></ul></td></tr></tbody></table>

Informationen und Beispiele zum Erstellen einer Ansicht, die mehr Text enthält und somit mehr Kontextinformationen bietet, finden Sie unter [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm) im Abschnitt [Anzeigen von zusätzlichem hilfreichen Text](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm#UseText) und [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm#Edit) .

## Farbe und Kontrast

**WCAG 2.1 AA-Prinzip:** Wahrnehmbarkeit, Verständlichkeit

Farbe erleichtert die Unterscheidung zwischen Markierungen in einer Ansicht. Für Benutzer mit Sehbehinderungen reicht eine geeignete Farbgebung allein jedoch nicht aus, um alles voneinander unterscheiden zu können. Zu viele Farben sind besonders verwirrend, wenn eine Ansicht viele Markierungen enthält. Halten Sie sich bei der Verwendung von Farbe in Ansichten an die folgenden Richtlinien:

- Tableau bietet eine spezielle Palette für Personen mit einer Farbsehschwäche, die Ihnen bei der Auswahl der geeigneten Farben für Ihre Ansicht hilft. Achten Sie bei jeder verwendeten Farbpalette auf ausreichend Kontrast und weisen Sie Farben zu, die sich durch die jeweilige Helligkeit unterscheiden.
- Verwenden Sie bei Linienmarkierungen zusätzliche Optionen wie Formen, Größe und Beschriftungen zur Unterscheidung.
- Verwenden Sie Tools zur [Kontrastanalyse](https://www.paciellogroup.com/resources/contrastanalyser/), um die besten Textfarben und Hintergründe mit einem geeigneten Kontrastverhältnis auszuwählen. Achten Sie darüber hinaus bei Text auf einen ausgeprägten Farbkontrast, der dem Standard für Kontrastverhältnisse von 4,5:1 (3:1 für großen Text) entspricht.
    
    **Beispiel:** In diesem Beispiel werden zwei Liniendiagramme angezeigt. In dem einen Diagramm unterscheiden sich die Linien nur durch die Farbe, in dem anderen werden geeignetere Farben und Formen zur Unterscheidung der Markierungen verwendet.
    
    <table><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Nicht leicht zugänglich – Markierungen unterscheiden sich nur durch die Farbe</th><th style="text-align: left;">Leichter zugänglich – Markierungen unterscheiden sich durch Farbe und Form</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/accessibility_badcolor.png" alt="Liniendiagramm, das nur Farben zur Unterscheidung von Markierungen anzeigt"></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/accessibility_colorshape.png" alt="Liniendiagramm, das sowohl Farben als auch Formen zur Unterscheidung von Markierungen verwendet"></td></tr><tr><td><ul><li><p>In dieser Ansicht unterscheiden sich die Linien nur durch die Farbe voneinander.</p></li><li><p>Für die Markierungen in dieser Ansicht wird keine Farbpalette verwendet, die für Benutzer mit Sehbehinderungen barrierefrei zugänglich ist.</p></li></ul></td><td><ul><li><p>In diesem Beispiel wird die gleiche Ansicht gezeigt, es werden jedoch sowohl Farbe als auch Formen zur Unterscheidung der Markierungen verwendet.</p></li><li><p>Eine Farblegende und eine Formenlegende mit deutlichen Titeln erläutern, was die Farben und Formen in der Ansicht darstellen.</p></li></ul></td></tr></tbody></table>

Informationen und Beispiele zum Erstellen einer Ansicht, in der Farben zur Unterscheidung von Markierungen verwendet werden, finden Sie im Abschnitt [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm#ColorContrast) unter [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm).

## Veröffentlichen Ihrer Ansicht

**WCAG 2.1 AA-Prinzip:** Wahrnehmbarkeit, Bedienbarkeit, Verständlichkeit

Damit Ihre Ansichten Ihren Benutzern zur Verfügung stehen, veröffentlichen Sie sie in Tableau Server oder Tableau Cloud. Klicken Sie dann im Symbolleistenmenü auf Freigeben. Benutzer können mit der Ansicht und den Symbolleistenschaltflächen mithilfe einer Bildschirmsprachausgabe oder einer Tastatur interagieren. Weitere Informationen finden Sie unter [Tastaturzugriff für Tableau im Web](https://help.tableau.com/current/public/desktop/de-de/access_keyboard_navigation.htm).

Informationen zum Veröffentlichen und Einbetten von Arbeitsmappen sowie zum Auffinden des Einbettungscodes finden Sie im Abschnitt [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm#Publish) unter [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/public/desktop/de-de/accessibility_create_view.htm).