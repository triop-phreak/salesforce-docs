---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 146d4c6e239a9a536b07354c28642fee4ba19a13914dcc40d7caee0b666e94f1
title: Die Erkenntnisse-Plattform und Erkenntnistypen in Tableau Pulse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 042b62ff3558ad4c5d025eada40fcdbbfd9117aa062e536d5317963f6828c12c
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Die Erkenntnisse-Plattform und Erkenntnistypen in Tableau Pulse

Wenn Sie eine Metrik in Tableau Pulse erstellen, erhalten Sie automatisch die Erkenntnisse, die Tableau Pulse für diese Metrik erkennt. Die Erkenntnis-Plattform in Tableau Pulse erkennt Treiber, Trends, Faktoren und Ausreißer für Metriken. Sie markiert und beschreibt wichtige Erkenntnisse proaktiv mithilfe natürlicher Sprache und visueller Erklärungen. Die beste Erkenntnis für jede Metrik wird mit der Metrik angezeigt.

Zusätzlich generiert Tableau Pulse Fragen zu den Erkenntnissen, die in Bezug auf eine Metrik erkannt werden. Diese geführte Frage-und-Antwort-Erfahrung enthüllt nach und nach Erkenntnisse im Kontext der Metrik. Wenn Sie auf eine vorgeschlagene Frage zu den Daten klicken, wird die jeweilige Antwort in Diagrammen mit Erkenntnissen zu den zugrunde liegenden Daten angezeigt.

Weitere Informationen finden Sie unter [Tableau Pulse: Proaktive Antworten auf Ihre allgemeinen Geschäftsfragen mit automatisierten Erkenntnissen](https://www.tableau.com/de-de/blog/tableau-pulse-automated-business-insights) Und [Wie Tableau Pulse NLP mit Fragen und Antworten angeht, um alle zu befähigen](https://www.tableau.com/de-de/blog/how-tableau-pulse-approaches-nlp-with-qa).

## Arten von Erkenntnissen, die von Tableau Pulse erkannt werden

Die Fragen, die Benutzer typischerweise zu Metriken stellen, können in bekannte Analysemuster eingeteilt werden: deskriptiv, diagnostisch, prädiktiv und präskriptiv.

- Beschreibende Fragen: Was ist mit meiner Metrik passiert?
- Diagnosefragen: Warum ist es passiert?
- Vorausschauende Fragen: Was wird wahrscheinlich als nächstes passieren?
- Präskriptive Fragen: Welche Maßnahmen sollte ich ergreifen?

Die Erkenntnis-Plattform in Tableau Pulse konzentriert sich darauf, Benutzern bei der Beantwortung grundlegender beschreibender Fragen zu ihren Metriken zu helfen, wie zum Beispiel:

- Wie stark hat sich ein Metrikwert seit dem letzten Zeitraum oder dem gleichen Zeitraum des letzten Jahres verändert?
- Wie verläuft der Trend einer Metrik im Zeitverlauf?
- Welche Elemente einer Dimension tragen am meisten zu einem Metrikwert bei?
- Welche anderen Dimensionen treiben einen metrischen Wert in eine positive Richtung?

Einblicke in Tableau Pulse können Benutzer auf versteckte Veränderungen oder Anomalien in Tableau Pulse-Metriken aufmerksam machen, sodass sie Probleme besser diagnostizieren können. Beispiel:

- Ist der Metrikwert höher oder niedriger als normal?
- Ist der Metrikwert ungewöhnlich auf wenige Entitäten einer Dimension konzentriert?
- Hat sich der Trend der Metrik in letzter Zeit geändert?
- Gibt es ungewöhnlich große Datensätze oder Ausreißer, die sich auf den Metrikwert auswirken?

## Erkenntnistypen in Tableau Pulse

Die folgenden Erkenntnistypen werden in Tableau Pulse verwendet:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>Erkenntnistyp</b></td><td><b>Beschreibung</b></td><td><b>Konfigurierbar?</b></td></tr><tr><td><p>Periodenübergreifende Änderung</p></td><td><p>Zeigt, wie sich eine Metrik zwischen zwei Zeiträumen verändert hat.</p><p>Diese Erkenntnis wird als Teil jeder Metrik angezeigt.</p></td><td><p>Standardmäßig immer aktiviert</p><p>Tableau Pulse berücksichtigt die Einblicke in die periodenübergreifende Änderung für Einblicke in Zusammenfassungen.</p></td></tr><tr><td>Korrelierte Metriken (Tableau+-Lizenzedition erforderlich)</td><td>Zeigt eine Beziehung zwischen zwei Metriken basierend auf Kandidaten an, die für eine Korrelation in Betracht gezogen werden.</td><td>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden. Erfordert die Auswahl von bis zu fünf möglichen Korrelationskandidaten, die mit einer einzelnen Metrikdefinition verglichen werden sollen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Konfigurieren von Erkenntnissen</a>.</td></tr><tr><td><p>Ausreißer auf Rekordniveau</p></td><td><p>Zeigt extrem hohe oder niedrige Werte für eine Metrik im Kontext von Zeilenwerten der Metrik über einen bestimmten Zeitraum hinweg.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden. Erfordert die Auswahl eines Datensatzkennungsfelds. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Konfigurieren von Erkenntnissen</a>.</p></td></tr><tr><td><p>Prognose (Tableau+-Lizenzedition erforderlich)</p></td><td><p>Zeigt die erwarteten Werte für eine Metrik für den Rest des Zeitraums zusammen mit einem Prognose-Konfidenzbereich an. Prognosen werden auf der Grundlage historischer Metrikdaten berechnet und nur dann im Übersichtsdiagramm für eine Metrik angezeigt, wenn Tableau Pulse von der Prognose überzeugt ist. Die Prognosekonfidenz wird von der Datenqualität, -varianz und -aktualität sowie der Anzahl der zu prognostizierenden Datumszeiträume beeinflusst. Sie können eine Prognose mit niedriger Konfidenz anzeigen, indem Sie auf der Seite „Erkundung der Einblicke“ einer Metrik auf die Schaltfläche „Fragen“ klicken.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p></td></tr><tr><td><p>Aktueller Trend</p></td><td><p>Zeigt aktuelle Trends an, um die Änderungsrate, Richtung und Schwankungen des Metrikwerts zu kommunizieren.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p></td></tr><tr><td><p>Trendänderungswarnung</p></td><td><p>Zeigt neue Trends an, die deutlich vom aktuellen Trend abweichen. Diese Erkenntnisse vermitteln die Änderungsrate, Richtung und Schwankungen des Metrikwerts.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p></td></tr><tr><td><p>Unerwartete Werte</p></td><td><p>Zeigt an, wann der Wert einer Metrik für einen bestimmten Zeitraum höher oder niedriger als der erwartete Bereich ist, der auf historischen Beobachtungen der Metrik basiert.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p><p>Deaktivieren Sie diese Erkenntnis, um die Textbeschreibung und den erwarteten Bereich (blau schattiertes Band im Diagramm) für die Erkenntnis „Unerwartete Werte“ auszublenden.</p><p>Tableau Pulse berücksichtigt die Erkenntnis „Unerwartete Werte“ für Erkenntniszusammenfassungen.</p></td></tr><tr><td><p>Aufschlüsselung „Ziel und Schwellenwert“</p></td><td><p>Zeigt den Fortschritt in Bezug auf ein Ziel oder Schwellenwert in dem Aufschlüsselungsdiagramm für eine Metrik an.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p></td></tr><tr><td><p>Fortschritt zum Ziel (Tableau+-Lizenz erforderlich)</p></td><td><p>Zeigt an, ob eine Metrik mit einer Summen- oder Zähl-Aggregation auf dem richtigen Weg ist, ihr Ziel bis zum Ende des Zeitraums zu erreichen. Zu diesem Zweck muss die Prognose-Erkenntnis aktiviert sein.</p></td><td><p>Sie kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen aktiviert bzw. deaktiviert werden. Wenn Sie die Prognose-Erkenntnis deaktivieren, wird auch die Erkenntnis „Fortschritt zum Ziel“ deaktiviert.</p></td></tr><tr><td><p>Wichtigste Treiber</p></td><td><p>Zeigt Werte für Dimensionselemente an, die sich am stärksten in die gleiche Richtung wie die beobachtete Änderung der Metrik geändert haben.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p></td></tr><tr><td><p>Wichtigste Detraktoren</p></td><td><p>Zeigt Werte für Dimensionselemente an, die sich am stärksten in die entgegengesetzte Richtung zur beobachteten Änderung der Metrik geändert haben.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p></td></tr><tr><td><p>Konzentrierter Beitragsalarm (Riskantes Monopol)</p></td><td><p>Wird angezeigt, wenn eine kleine Anzahl von Dimensionselementen den Großteil (50 % oder mehr) des Beitrags zu einer Metrik ausmacht.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p></td></tr><tr><td><p>Stärkste Faktoren</p></td><td><p>Zeigt die höchsten Werte in einer Dimension für eine Metrik innerhalb eines bestimmten Zeitraums an.</p><p>Ein starker Faktor ist ein Dimensionselement, das hinsichtlich seines Beitrags zum Wert der bereichsbezogenen Metrik, aggregiert über einen bestimmten Zeitraum, unter den ersten N liegt.</p></td><td><p>Standardmäßig immer aktiviert</p><p>Tableau Pulse nutzt die Einblicke in die stärksten Faktoren in Metriken für Aufschlüsselungen.</p></td></tr><tr><td><p>Schwächste Faktoren</p></td><td><p>Zeigt die niedrigsten Werte in einer Dimension für eine Metrik innerhalb eines bestimmten Zeitraums an.</p><p>Ein schwacher Faktor ist ein Dimensionselement, das im Hinblick auf seinen Beitrag zum Wert der bereichsbezogenen Metrik, aggregiert über einen bestimmten Zeitraum, unter den N liegt.</p></td><td><p>Kann auf der Registerkarte „Erkenntnisse“ in den Einstellungen der Metrikdefinitionen ein- oder ausgeschaltet werden.</p></td></tr></tbody></table>

## Wie Tableau Pulse vertrauenswürdige Erkenntnisse generiert und verwaltet

Hier sind einige Möglichkeiten, wie die Erkenntnis-Plattform automatisierte Geschäftseinblicke generiert, denen Benutzer vertrauen können:

- Der Tableau Pulse Insights Service beginnt mit der Verwendung standardisierter, deterministischer statistischer Modelle, um Fakten über Metriken zu ermitteln, die garantiert genau sind. Diese Fakten dienen als Grundlage für die Generierung von Erkenntnissen.
- Jeder generierte Einblick ist auf den Datensicherheitskontext (z. B. RLS-Einstellungen) des Benutzers beschränkt, der die Anfrage gestellt hat. Dieser Ansatz stellt sicher, dass Benutzer nur die Daten sehen können, zu deren Anzeige sie berechtigt sind.
- Analysten können die Erkennung verschiedener Erkenntnisse für eine Metrik aktivieren oder deaktivieren, sodass sie steuern können, was ihren Benutzern bereitgestellt wird.

Tableau Pulse führt all diese Elemente zusammen: Der Statistikdienst der Erkenntnis-Plattform nutzt den analytischen Kontext der verfolgten oder angezeigten Metrik, um eine automatische statistische Analyse durchzuführen, bei der Fakten über die Metrik generiert werden. Diese Fakten beantworten die verschiedenen Fragen anhand des Datensicherheitskontexts des Benutzers.

Es werden Zusammenfassungen der Erkenntnisse mithilfe natürlicher Sprache erstellt, die auf statistischen Wahrheiten basieren. Von KI in Tableau werden die relevantesten Fakten verarbeitet. Diese Fakten werden als Grundwahrheiten verwendet, um die Sprachgenerierung zu kontextualisieren. Die resultierenden generierten Fakten werden gebündelt und in mehreren Funktionen in Tableau Pulse als Erkenntniszusammenfassungen angezeigt, wenn KI in Tableau für eine Site aktiviert ist.

## Wie die Erkenntnis-Plattform die Relevanz bestimmt

Um das Rauschen zu reduzieren, zeigt Tableau Pulse nur die relevantesten und nützlichsten Erkenntnisse an – und vermeidet die Anzeige verrauschter oder falscher Ergebnisse. Die Erkenntnis-Plattform berücksichtigt die folgenden Faktoren, um sicherzustellen, dass die Erkenntnisse, die die Benutzer sehen, relevant und nützlich sind:

- **Der analytische Kontext für Erkenntnisse basiert auf der Tableau Pulse-Metrikdefinition**. Im Gegensatz zu anderen Lösungen, die in allen Spalten der Daten nach Erkenntnissen suchen, beschränkt die Erkenntnis-Plattform ihre Analyse auf die Kennzahlen und Dimensionen, auf die in der von Analysten kuratierten Metrikdefinition verwiesen wird. Darüber hinaus wird bei der Generierung von Erkenntnissen nur der gefilterte Kontext der Metrik berücksichtigt, die der Benutzer anzeigt oder verfolgt.
- **Erkenntnisse werden basierend auf der Auswirkung auf die Metrik eingestuft**. Jeder von der Erkenntnis-Plattform erkannte Fakt wird basierend auf seiner Auswirkung auf den Metrikwert bewertet. Zuerst werden nur die Fakten zurückgegeben, von denen festgestellt wurde, dass sie den größten statistischen Einfluss auf den Metrikwert haben.
- **Feedback personalisiert Erkenntnisse weiter**. Benutzer können die angezeigten Erkenntnisse mit einem „Daumen nach oben“ oder „Daumen nach unten“ versehen, um anzugeben, ob die Erkenntnisse nützlich sind. Die Erkenntnisse-Plattform lernt daraus, um die Arten von Erkenntnissen, die sie einem Benutzer zeigt, weiter zu personalisieren.
    
    **Hinweis**: Wenn die Site-Einstellung „Personalisierte Rangordnung der Erkenntnisse“ für Ihre Tableau-Site aktiviert ist, können Benutzer mit „Daumen hoch“ oder „Daumen runter“ Feedback zu Erkenntnissen geben. Diese Einstellung ist standardmäßig aktiviert. Weitere Informationen finden Sie unter [Deaktivieren der personalisierten Rangordnung der Erkenntnisse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#PersonalizedInsightRankingSet).

Wenn zusammen angewendet, stellen diese Faktoren sicher, dass Benutzern in Tableau Pulse von allen zu einer Metrik festgestellten Erkenntnissen nur diejenigen angezeigt werden, die am nützlichsten sind.

## Wie KI in Tableau Erkenntnisse in Tableau Pulse hervorhebt

Wenn die erforderlichen „KI in Tableau“-Site-Einstellungen aktiviert sind, bietet Tableau Pulse zusammengefasste Erkenntnisse in natürlicher Sprache und eine dialogorientierte Datenexploration.

### Zusammenfassungen von Erkenntnissen heben interessante Kennzahlen hervor

Wenn Erkenntniszusammenfassungen aktiviert sind und Sie zwei oder mehr Metriken verfolgen, bietet Tableau Pulse eine Übersicht, damit Sie die neuesten Erkenntnisse zu Ihren Metriken erhalten. Diese Erkenntniszusammenfassung erscheint oben in den Zusammenfassungen und auf der Startseite von Tableau Pulse. Informationen zum Aktivieren von Erkenntniszusammenfassungen finden Sie unter [Aktivieren von Erkenntniszusammenfassungen für Metriken](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#pulse-insight-summaries).

Tableau Pulse untersucht die von Ihnen verfolgten Metriken und nutzt KI in Tableau, um die wichtigsten Änderungen zusammenzufassen. „Periodenübergreifende Änderungen“ und „Unerwartete Werte“ sind die Erkenntnistypen, die für Erkenntniszusammenfassungen berücksichtigt werden.

Erkenntniszusammenfassungen verwenden ein Large Language Model, um einen personalisierten Überblick in einfacher Sprache zu bieten. KI in Tableau basiert auf der Einstein-Vertrauensebene. Dies ermöglicht vertrauenswürdige, ethische und transparente KI-gestützte Erfahrungen, ohne dabei die Datensicherheit und den Datenschutz zu beeinträchtigen. Weitere Informationen finden Sie unter [KI in Tableau für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-ai) und unter [Generative Einstein-KI für Tableau](https://help.tableau.com/current/tableau/de-de/about_tableau_gai.htm).

### Tableau Agent in Tableau Pulse bietet relevante Erkenntnisse für Gruppen von Metriken

Wenn Tableau Agent in Pulse aktiviert ist, wird diese Option auf der Tableau Pulse-Startseite für Metriken angezeigt, die nach Datenquelle, Definition oder Zeitraum gruppiert sind. Wenn Sie eine Frage auswählen, gelangen Sie zu einer Seite, wo wichtige Erkenntnisse, relevante Visualisierungen, Quellenangaben und Vorschläge für Folgefragen angezeigt werden. Da diese Funktion von KI in Tableau unterstützt wird, können Sie Fragen mit Ihren eigenen Worten stellen und erhalten Antworten zu Ihren Daten in natürlicher Sprache.

Tableau Agent in Pulse ist eine Funktion von Tableau+, die in den Site-Einstellungen von Tableau Cloud aktiviert werden muss. Weitere Informationen finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm) und [Aktivieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-enhancedQA-discover).