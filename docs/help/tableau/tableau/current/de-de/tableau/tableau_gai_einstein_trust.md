---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21dd0bbd0db3f4650daa3f92967cd253b3eaa6ea5c217e8c80a4f6e0803be54b
title: KI in Tableau und Vertrauen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66be50b2c9078574f0bdca7374060c66a0b58654f354d68df33aed3073f86e43
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Zum Hauptinhalt springen](#main-content)

# KI in Tableau und Vertrauen

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Es ist wichtig, dass Ihre Daten sicher bleiben, während Sie Innovationen mit neuer Technologie durchführen.Bei der KI in Tableau steht für uns Vertrauen an erster Stelle und wir sind bestrebt, die Sicherheit Ihrer Daten zu gewährleisten und gleichzeitig exakte und sichere Erlebnisse zu schaffen.

Seit Version 2025.3 sind Sie in der Lage, Tableau Agent in Tableau Server zu verwenden.Für Tableau Agent in Tableau Server müssen Sie eine Verbindung zu Ihrem eigenen LLM-Anbieter (Large Language Model) herstellen, wie beispielsweise OpenAI oder Azure OpenAI (verfügbar ab Version 2026.2).Wenn Sie Ihren eigenen LLM-Anbieter verwenden, laufen Ihre Anfragen nicht über die Einstein-Vertrauensebene und nutzen auch nicht die LLM-Anbietervereinbarungen von Salesforce.Die gesamte Datenverarbeitung, inklusive von PII-Schutz, wird von Ihrem eigenen Anbieter und etwaigen Vorkehrungen geregelt, die Sie getroffen haben.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

Der Inhalt in diesem Thema konzentriert sich in erster Linie auf die Verwendung von KI in Tableau-Features in Tableau Cloud.Alle Inhalte, die sich auf die Verwendung von KI in Tableau-Features in Tableau Server beziehen, werden speziell erwähnt.

## KI in Tableau und Ihre Daten

Damit Ihre Daten in Tableau Cloud sicher bleiben, hat Salesforce Vereinbarungen mit LLM-Anbietern (wie beispielsweise Azure OpenAI) getroffen.Organisationen können generative KI-Funktionen nutzen, ohne dass ihre privaten Daten für das Training des LLM verwendet werden.

In Tableau Server stellen Sie die Verbindung zu Ihrem eigenen LLM-Anbieter direkt über Ihren eigenen API-Schlüssel oder über ein benutzerdefiniertes Gateway her (Version 2026.3 und höher).Vergewissern Sie sich, dass Ihre LLM-Anbietervereinbarung und die zugehörigen Einstellungen den Datensicherheitsrichtlinien Ihres Unternehmens entsprechen.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

## Vertrauenswürdige generative KI

_Gilt nur für Tableau Cloud_

Die Salesforce-Lösungen mit generativer Einstein-KI werden auf der Grundlage von fünf Prinzipien für vertrauenswürdige generative KI entworfen, entwickelt und bereitgestellt.

- **Genauigkeit**: Wir legen bei unseren Modellen Wert auf Genauigkeit, Präzision und Erinnerung und untermauern unsere Modellergebnisse, wann immer möglich, mit Erklärungen und Quellen.Wir empfehlen, die Modellausgabe vor der Weitergabe an Endbenutzer von einem Menschen überprüfen zu lassen.
- **Sicherheit**: Wir arbeiten daran, Verzerrungen, Toxizität und schädliche Ergebnisse von Modellen, die in unseren Produkten verwendet werden, durch branchenführende Erkennungs- und Schadensminderungstechniken zu erkennen und zu mindern.
- **Transparenz**: Wir stellen sicher, dass unsere Modelle und Funktionen die Herkunft der Daten respektieren und, wann immer möglich, auf Ihren Daten basieren.
- **Ermächtigung**: Wir glauben, dass unsere Produkte die Fähigkeiten der Menschen erweitern und ihnen helfen sollten, effizienter und zielstrebiger zu arbeiten.
- **Nachhaltigkeit**: Wir streben danach, Modelle in der richtigen Größe zu bauen, bei denen die Genauigkeit im Vordergrund steht und unser CO2-Fußabdruck reduziert wird.

Weitere Informationen zu vertrauenswürdiger KI finden Sie unter [Salesforce-Forschung: Vertrauenswürdige KI](https://www.salesforceairesearch.com/trusted-ai)

## Von KI in Tableau unterstützte Sprachen und Gebietsschemata

Die KI-Funktionen in Tableau unterstützen Englisch (en\_US).Seit Version 2025.1 (Februar-Release) wird für Tableau Agent und Tableau Pulse in den in diesem Abschnitt aufgeführten Funktionsbereichen eine Teilmenge zusätzlicher Sprachen unterstützt.Derzeit unterstützt generative KI in Tableau Catalog und in Tableau Agent in der Dashboard F&A-Funktion nur Englisch (en\_US).

- Tableau Pulse-Erkenntniszusammenfassungen und verbesserter semantischer Abgleich in der Funktion „Fragen und Antworten“
- Tableau Agent in Pulse (2025.2 und höher)
- Tableau Agent in der Tableau Prep-Webdokumenterstellung
- Tableau Agent in Tableau Prep Builder (2025.2 und höher)
- Tableau Agent in der Visualisierungserstellung
- Die Funktionen „Übersicht“ und „Erkenntnisse“ von Tableau Agent in Dashboards (ab Tableau Cloud-Version 2026.2.4)
- Tableau Agent in Tableau Desktop

### PII, Datensicherheit und mehrsprachige Unterstützung

Die Unterstützung für personenbezogene Daten (PII) kann variieren, je nachdem, ob Sie Tableau Agent in Tableau Cloud oder Tableau Server verwenden.

#### Tableau Cloud

Die Einstein-Vertrauensebene wurde unter Berücksichtigung regionaler und sprachspezifischer PII-Muster entwickelt.Features von KI in Tableau erben die Einstein-Vertrauensebene und -Sicherheitskontrollen für unterstützte Sprachen.Einige Sprachen unterstützen die musterbasierte Datenmaskierung, die Toxizitätserkennung oder Audit- und Feedbackdaten möglicherweise nicht vollständig.

Weitere Informationen zu den unterstützten Datentypen und zur verfügbaren Toxizitätserkennung nach Sprache sowie zu den Arten von Audit-Daten, die für die generative KI erfasst werden, finden Sie in der Salesforce-Hilfe unter [Einstein Trust Layer-Region und Sprachunterstützung](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [Informationen zu Überprüfungs- und Feedbackdaten der generativen AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5), and [Maskierung von Daten für große Sprachmodelle](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5).

#### Tableau Server (Version 2025.3 und höher)

KI in Tableau-Features laufen, wenn mit Tableau Server verbunden, nicht über die Einstein-Vertrauensebene.Stattdessen werden Ihre Anfragen entweder direkt oder über ein benutzerdefiniertes Gateway an Ihren eigenen LLM-Anbieter gesendet.Dazu gehört auch die PII-Maskierung für verschiedene Sprachen.Sie sind dafür verantwortlich, sicherzustellen, dass dieser Dienst und Ihre Vereinbarung personenbezogene Daten in allen von Tableau Agent unterstützten Sprachen effektiv erkennen und schützen können.

Sicherheit auf Zeilenebene mit Datenquellenfiltern wird respektiert.

Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

### Sprachen und Gebietsschemata nach Funktionsbereich

Bei Verwendung von Tableau Agent in Tableau Cloud oder Tableau Server (ab Version 2025.3) basiert die in Antworten der generativen KI verwendete Sprache auf der Sprache, die für Sie in Eigene Kontoeinstellungen festgelegt ist.Wenn die Einstellung in Eigene Kontoeinstellungen auf Keine Angabe festgelegt ist, wird stattdessen die Spracheinstellung des Browsers verwendet.

Bei Verwendung von Tableau Agent in Tableau Desktop und in Tableau Prep Builder werden Antworten der generativen KI in der Sprache ausgegeben, die im Menü Hilfe > Sprache auswählen ausgewählt ist.

Die folgenden Sprachen werden derzeit unterstützt.

#### Tableau Pulse-Erkenntniszusammenfassungen und Tableau Agent in Pulse

**Hinweis**: Die Maskierungsfunktion der Einstein-Vertrauensebene unterstützt sechs Hauptsprachen. Bei anderen Sprachen kann sich die Antwortqualität verringern.Metriknamen bleiben in der Originalsprache.Die Erkennung der Eingabesprache kann in nicht unterstützten Gebietsschemata variieren.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Sprache</b></td><td><b>Code</b></td></tr><tr><td>Chinesisch (vereinfacht)</td><td>zh_CN</td></tr><tr><td>Chinesisch (traditionell)</td><td>zh_TW</td></tr><tr><td>Niederländisch</td><td>nl_NL</td></tr><tr><td>Englisch (Vereinigtes Königreich)</td><td>en_GB</td></tr><tr><td>Englisch (Vereinigte Staaten)</td><td>en_US</td></tr><tr><td>Französisch (Kanada)</td><td>fr_CA</td></tr><tr><td>Französisch (Frankreich)</td><td>fr_FR</td></tr><tr><td>Deutsch</td><td>de_DE</td></tr><tr><td>Italienisch</td><td>it_IT</td></tr><tr><td>Japanisch</td><td>ja_JP</td></tr><tr><td>Koreanisch</td><td>ko_KR</td></tr><tr><td>Portugiesisch (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanisch</td><td>es_ES</td></tr><tr><td>Schwedisch</td><td>sv_SE</td></tr><tr><td>Thailändisch</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in der Tableau Prep-Webdokumenterstellung

**Hinweis**: Musterbasierte Datenmaskierung und Toxizitätserkennung sind für Französisch (Kanada), Koreanisch und Portugiesisch derzeit nicht verfügbar.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Sprache</b></td><td><b>Code</b></td></tr><tr><td>Chinesisch (vereinfacht) Verfügbar ab 2025.3</td><td>zh_CN</td></tr><tr><td>Chinesisch (traditionell) Verfügbar ab 2025.3</td><td>zh_TW</td></tr><tr><td>Niederländisch (verfügbar ab 2025.3)</td><td>nl_NL</td></tr><tr><td>Englisch (Vereinigtes Königreich)</td><td>en_GB</td></tr><tr><td>Englisch (Vereinigte Staaten)</td><td>en_US</td></tr><tr><td>Französisch (Kanada) verfügbar ab 2025.2</td><td>fr_CA</td></tr><tr><td>Französisch (Frankreich)</td><td>fr_FR</td></tr><tr><td>Deutsch</td><td>de_DE</td></tr><tr><td>Italienisch</td><td>it_IT</td></tr><tr><td>Japanisch</td><td>ja_JP</td></tr><tr><td>Koreanisch (verfügbar ab 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugiesisch (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanisch</td><td>es_ES</td></tr><tr><td>Schwedisch (verfügbar ab 2025.3)</td><td>sv_SE</td></tr><tr><td>Thailändisch (verfügbar ab 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Prep Builder

Tableau Agent in Tableau Prep Builder ist ab Version 2025.2 verfügbar.

**Hinweis**: Musterbasierte Datenmaskierung und Toxizitätserkennung sind für Französisch (Kanada), Koreanisch und Portugiesisch derzeit nicht verfügbar.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Sprache</b></td><td><b>Code</b></td></tr><tr><td>Chinesisch (vereinfacht) Verfügbar ab 2025.3</td><td>zh_CN</td></tr><tr><td>Chinesisch (traditionell) Verfügbar ab 2025.3</td><td>zh_TW</td></tr><tr><td>Niederländisch (verfügbar ab 2025.3)</td><td>nl_NL</td></tr><tr><td>Englisch (Vereinigtes Königreich)</td><td>en_GB</td></tr><tr><td>Englisch (Vereinigte Staaten)</td><td>en_US</td></tr><tr><td>Französisch (Kanada) verfügbar ab 2025.2</td><td>fr_CA</td></tr><tr><td>Französisch (Frankreich)</td><td>fr_FR</td></tr><tr><td>Deutsch</td><td>de_DE</td></tr><tr><td>Italienisch</td><td>it_IT</td></tr><tr><td>Japanisch</td><td>ja_JP</td></tr><tr><td>Koreanisch (verfügbar ab 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugiesisch (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanisch</td><td>es_ES</td></tr><tr><td>Schwedisch (verfügbar ab 2025.3)</td><td>sv_SE</td></tr><tr><td>Thailändisch (verfügbar ab 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent – Übersicht und Erkenntnisse für die Webdokumenterstellung und das Dashboard

**Hinweis**: Musterbasierte Datenmaskierung und Toxizitätserkennung sind für Französisch (Kanada), Koreanisch und Portugiesisch derzeit nicht verfügbar.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Sprache</b></td><td><b>Code</b></td></tr><tr><td>Chinesisch (vereinfacht) Verfügbar ab 2025.3</td><td>zh_CN</td></tr><tr><td>Chinesisch (traditionell) Verfügbar ab 2025.3</td><td>zh_TW</td></tr><tr><td>Niederländisch (verfügbar ab 2025.3)</td><td>nl_NL</td></tr><tr><td>Englisch (Vereinigtes Königreich)</td><td>en_GB</td></tr><tr><td>Englisch (Vereinigte Staaten)</td><td>en_US</td></tr><tr><td>Französisch (Kanada) verfügbar ab 2025.2</td><td>fr_CA</td></tr><tr><td>Französisch (Frankreich)</td><td>fr_FR</td></tr><tr><td>Deutsch</td><td>de_DE</td></tr><tr><td>Italienisch</td><td>it_IT</td></tr><tr><td>Japanisch</td><td>ja_JP</td></tr><tr><td>Koreanisch (verfügbar ab 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugiesisch (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanisch</td><td>es_ES</td></tr><tr><td>Schwedisch (verfügbar ab 2025.3)</td><td>sv_SE</td></tr><tr><td>Thailändisch (verfügbar ab 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Desktop

**Hinweis**: Musterbasierte Datenmaskierung und Toxizitätserkennung sind für Französisch (Kanada), Koreanisch und Portugiesisch derzeit nicht verfügbar.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Sprache</b></td><td><b>Code</b></td></tr><tr><td>Chinesisch (vereinfacht) Verfügbar ab 2025.3</td><td>zh_CN</td></tr><tr><td>Chinesisch (traditionell) Verfügbar ab 2025.3</td><td>zh_TW</td></tr><tr><td>Niederländisch (verfügbar ab 2025.3)</td><td>nl_NL</td></tr><tr><td>Englisch (Vereinigtes Königreich)</td><td>en_GB</td></tr><tr><td>Englisch (Vereinigte Staaten)</td><td>en_US</td></tr><tr><td>Französisch (Kanada) verfügbar ab 2025.2</td><td>fr_CA</td></tr><tr><td>Französisch (Frankreich)</td><td>fr_FR</td></tr><tr><td>Deutsch</td><td>de_DE</td></tr><tr><td>Italienisch</td><td>it_IT</td></tr><tr><td>Japanisch</td><td>ja_JP</td></tr><tr><td>Koreanisch (verfügbar ab 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugiesisch (Brasilien)</td><td>pt_BR</td></tr><tr><td>Spanisch</td><td>es_ES</td></tr><tr><td>Schwedisch (verfügbar ab 2025.3)</td><td>sv_SE</td></tr><tr><td>Thailändisch (verfügbar ab 2025.3)</td><td>th_TH</td></tr></tbody></table>

## LLM-Auswahl und geo-sensitives LLM-Anforderungsrouting

_Gilt nur für Tableau Cloud_

Tableau Agent unterstützt nicht die Auswahl eines von Salesforce verwalteten LLMs (Large Language Model).Stattdessen testet und wählt Tableau auf der Grundlage von Leistung, Genauigkeit und Kosten das beste Modell für den Einsatz aus.

Die von Tableau Agent verwendeten Modelle unterstützen geo-sensitives Routing über die Einstein-Plattform für generative KI.Welche Azure OpenAI-Instanz die nächstgelegene ist, wird anhand der Data Cloud-Region für Ihre verbundene Salesforce-Organisation bestimmt.Wenn ein Modell in Ihrer Data Cloud-Region nicht verfügbar ist oder nicht genügend Kapazität zur Verfügung steht, werden die Anfragen in die US-Region weitergeleitet.

Informationen darüber, welche LLM-Modelle konkret in Ihrer Version von Tableau Agent gerade verwendet werden, finden Sie unter [KI in Tableau und Datennutzung](https://help.tableau.com/current/tableau/de-de/tableau_gai_data.htm).Weitere Informationen über geo-sensitives Routing von LLM-Anfragen finden Sie unter [Geobewusste LLM-Anforderungsweiterleitung auf der Plattform für generative AI von Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) und [Routing für geo-sensitive Modelle](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) in der Salesforce-Hilfe.

## Die Einstein-Vertrauensebene in Aktion

_Gilt nur für Tableau Cloud_

KI in Tableau in Tableau Cloud basiert auf Einstein AI und übernimmt die Einstein-Vertrauensebene und -Sicherheitskontrollen.

### Tableau Pulse

Die Erkenntniszusammenfassungen basieren auf vorlagenbasierten Erkenntnissen und Werten, die mithilfe deterministischer statistischer Modelle berechnet werden.Tableau Pulse basiert außerdem auf einer Metrikebene, die einen begrenzten, sicheren Raum für die Erkennung von Erkenntnissen bietet.Tableau Pulse verwendet generative KI, um die Sprache der von Tableau generierten Erkenntnisse zu verbessern und zu synthetisieren.Das Ergebnis sind zusammengefasste Erkenntnisse in leicht verständlicher Sprache, mit denen sich der Benutzer schnell auseinandersetzen kann.

Der semantische Abgleich der Funktion „Fragen und Antworten“ wurde für alle Sprachen verbessert.Fragen und Erkenntnistexte werden im Zuge der Berechnung des semantischen Abgleichs an OpenAI gesendet.Alle Aufrufe von OpenAI erfolgen über die Einstein-Vertrauensebene.

Die Funktion „Tableau Agent in Pulse“ verwendet statistische Algorithmen, um gruppierte Metriken zu untersuchen und Erkenntnisse bereitzustellen, die relevant, interessant und untersuchenswert sind.Tableau Agent in Pulse nutzt generative KI, um intuitive Schlüsselerkenntnisse, relevante Visualisierungen, Quellenangaben und Vorschläge für Folgefragen zu generieren.Da diese Funktion auf KI in Tableau basiert, können Sie Fragen in Ihren eigenen Worten stellen und Antworten zu Ihren Daten in natürlicher Sprache erhalten.

Tableau Agent in Pulse unterstützt jetzt mehrsprachige Fragen und Antworten in den von Tableau Cloud unterstützten Sprachen.Vorgeschlagene Fragen, Folgefragen und Erkenntniszusammenfassungen passen sich an die Spracheinstellung der Website an.Tableau Agent in Pulse erkennt die Eingabesprache einer gestellten Frage und gibt nahtlos LLM-generierte Antworten in dieser Sprache zurück – auch wenn sie sich von der Site- oder Datensprache unterscheidet.Metriknamen und Filter bleiben aus Gründen der Übersichtlichkeit und Konsistenz immer in der ursprünglichen Sprache, in der sie erstellt wurden.

**Hinweis**: Die Maskierungsfunktion der Einstein-Vertrauensebene unterstützt sechs Hauptsprachen. Bei anderen Sprachen kann sich die Antwortqualität verringern.Metriknamen bleiben in der Originalsprache.Die Erkennung der Eingabesprache kann in nicht unterstützten Gebietsschemata variieren.

Tableau Agent in Pulse nutzt durch die Einstein-Vertrauensebene fortschrittliche Techniken des Mustervergleichs und des maschinellen Lernens, um vertrauliche Daten in Prompts zu erkennen.Personenbezogene Daten (PII) wie Namen und E-Mail-Adressen werden bei der Verwendung zum maschinellen Lernen automatisch maskiert.Um optimale Ergebnisse zu erzielen, sollten Sie Ihre Daten mit eindeutigen Entitätsbezeichnern und konsistenten Feldbeschriftungen strukturieren, um Mehrdeutigkeiten zu minimieren und genaue Ergebnisse bei der Anwendung der Maskierung sicherzustellen.

### Tableau Agent

**Hinweis**: Was den Umgang mit Ihren Daten angeht, gibt es einige Unterschiede, je nachdem, ob Sie Tableau Agent mit Tableau Cloud oder mit Tableau Server verwenden.Weitere Informationen finden Sie unter [Tableau Agent in Aktion in Tableau Server (Version 2025.3 und höher)](#Tableau).Unabhängig davon, welche Verbindung Sie verwenden, als Ergebnis aus dem LLM erhalten Sie eine Visualisierung, eine Berechnung, einen Prep-Schemaplan oder eine Asset-Beschreibung, die Sie überprüfen können.

Damit Tableau Agent eine Visualisierung zurückgeben, ein Dashboard analysieren, eine Berechnung erstellen oder erklären, ein Schema aufbereiten und transformieren oder Vorschläge zur Aufbereitung für ein Schema machen oder eine Asset-Beschreibung vorschlagen kann, müssen wir zunächst Tableau Agent in Ihren Daten verankern.

Wenn Sie Tableau Agent starten, fragen wir die Datenquelle ab, mit der Sie verbunden sind, und erstellen eine Zusammenfassung aus Feldmetadaten, z. B. Feldbeschriftungen, Feldbeschreibungen aus Kommentaren (die ersten 150 Zeichen) in Tableau Desktop oder aus Tableau Catalog, Datenrollen und Datentypen.Außerdem werden bis zu 1.000 eindeutige Feldwerte erfasst, wenn der Datentyp eine Zeichenfolge (Text) ist.Diese Zusammenfassung wird an das Large Language Model (LLM) gesendet, um Vektoreinbettungen zu erstellen, damit Tableau Agent den Kontext Ihrer Daten verstehen kann.Die Erstellung der Zusammenfassung erfolgt innerhalb von Tableau, und die Zusammenfassungskontextdaten werden vom LLM vergessen, sobald die Vektoreinbettungen erstellt sind.

Ab Version 2026.3.1 nimmt Tableau Agent beim Starten automatisch Stichproben Ihrer Daten, um die Antworten für Dashboard F&A zu verbessern.Weitere Informationen finden Sie unter [Dashboard F&A](https://help.tableau.com/current/pro/desktop/de-de/dashboard-narratives.htm#dashboard-qa).

Wenn Sie eine Frage oder Anfrage in den Konversationsbereich eingeben, wird ein kombinierter Prompt – bestehend aus der Benutzereingabe, den Metadaten für den aktuellen Status der Visualisierung (Webdokumenterstellung) oder des Tableau Prep-Schemas und dem historischen Kontext – vom Konversationsbereich über die Einstein-Vertrauensebene zum LLM gesendet.

Wenn Sie Tableau Agent in Tableau Cloud verwenden, verläuft der Prompt über die Einstein-Vertrauensebene zu dem LLM.

Mit der Einstein-Vertrauensebene können personenbezogene Daten (PII) durch musterbasierte Datenmaskierung maskiert werden, bevor sie an das LLM gesendet werden.PII werden mithilfe von Methoden des maschinellen Lernens und Mustervergleichs in Prompts durch generische Token ersetzt und dann in der Antwort mit den Originalwerten demaskiert.Weitere Informationen zur PII-Maskierung finden Sie unter [Unterstützung der Regionalsprache der Einstein-Vertrauensebene](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) in der Salesforce-Hilfe.

Die Antwort fließt zurück durch die Einstein-Vertrauensebene, um auf Toxizität überprüft zu werden und alle maskierten Daten zu demaskieren.Aufgrund unserer Null-Datenspeicherungsrichtlinie mit unseren externen LLM-Anbietern werden alle an das LLM gesendeten Daten nicht gespeichert und nach dem Senden einer Antwort gelöscht.

Techniken wie diese stellen sicher, dass unsere Produkte generative KI auf vertrauenswürdige Weise übernehmen.Gleichzeitig werden Ihre Kundendaten nicht zum Trainieren eines globalen Modells verwendet.

Möchten Sie mehr über die Einstein-Vertrauensebene erfahren?Sehen Sie sich [Einstein-Vertrauensebene: Entwickelt für Vertrauen](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) in der Salesforce-Hilfe an oder nutzen Sie das Modul [Einstein-Vertrauensebene](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer) auf Salesforce Trailhead.

## Tableau Agent in Aktion in Tableau Server (Version 2025.3 und höher)

**Hinweis**: Tableau Agent in Tableau Server ist für die Funktionen „Visualisierungserstellung“ und „Tableau Prep-Datenvorbereitung“ verfügbar.Ab Version 2026.3 ist Tableau Agent in Dashboards als Betaversion mit Tableau Server+ verfügbar.

Wenn Sie Tableau Agent in Tableau Server verwenden, nutzen Sie den LLM-Anbieter Ihrer Organisation, z. B. OpenAI oder Azure OpenAI (verfügbar ab Tableau Server Version 2026.2).Ab Version 2026.3 können Sie auch eine Verbindung zu einem benutzerdefinierten Gateway herstellen, um ein beliebiges Modell zu verwenden.

Wenn Sie im Konversationsbereich eine Frage eingeben oder nach etwas fragen, verwendet der Prompt nicht die Einstein-Vertrauensebene.Das bedeutet, dass die integrierten Features von Tableau zum Ausblenden persönlicher Informationen und zum Verwalten von Daten nicht funktionieren.Stattdessen sendet Tableau Ihre Benutzerfrage und eine kleine zufällige Stichprobe von Werten pro Feld an Ihr LLM-Konto.

Für etwaigen Datenschutz oder PII-Maskierung, die seitens Ihres Anbieters erfolgt, sind Sie verantwortlich.Stellen Sie sicher, dass Ihre eigene LLM-Anbietervereinbarung und die zugehörigen Einstellungen den Datensicherheitsrichtlinien Ihres Unternehmens entsprechen.

Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

## Tableau Agent in Aktion in Tableau Studio

**Hinweis**: Für Tableau Agent in Tableau Studio ist Folgendes erforderlich: Tableau Desktop ab Version 2026.3.1, eine Site-Berechtigung als Creator oder höher, und Sie müssen bei einer Tableau-Site mit einer berechtigten Lizenz angemeldet sein.Weitere Informationen finden Sie unter [Verwenden von Tableau Agent für Tableau Studio.](https://help.tableau.com/current/pro/desktop/de-de/tableau-studio-agent.htm)  
Wie Ihre Daten verarbeitet werden, hängt davon ab, ob Sie sich bei einer Tableau Cloud- oder einer Tableau Server-Site anmelden.Unabhängig davon, was Sie verwenden, ist das Ergebnis aus dem LLM etwas, das Sie überprüfen können, zum Beispiel eine Visualisierung, eine Berechnung oder eine Erweiterung.

### Basieren von Tableau Agent auf Ihren Daten

Wenn Sie eine Verbindung zu einer Datenquelle herstellen und Tableau Agent öffnen, fragt Tableau Studio die Datenquelle ab und erstellt eine Zusammenfassung.Die Zusammenfassung wird an das LLM gesendet, um Vektor-Einbettungen zu erstellen, damit Tableau Agent den Kontext Ihrer Daten versteht.Das LLM vergisst die Zusammenfassung, sobald die Einbettungen erstellt sind.

### Senden einer Anforderung

Wenn Sie eine Anforderung im Tableau Agent-Fenster eingeben, kombiniert Tableau Studio Ihre Eingabe, Metadaten zum aktuellen Status Ihrer Arbeitsmappe und die früheren Nachrichten in der Konversation zu einem einzigen Prompt.

- **Tableau Cloud:** Der Prompt verläuft durch die Einstein-Vertrauensebene zum LLM.Wenn Sie mit einer konfigurierten Salesforce-Organisation verbunden sind, maskiert die Einstein-Vertrauensebene personenbezogene Daten (PII) mittels musterbasierter Datenmaskierung, bevor der Prompt gesendet wird (und demaskiert sie in der Antwort).Das LLM bewahrt Ihre Daten nicht auf, und Ihre Daten werden nicht zum Trainieren globaler Modelle verwendet.
- Tableau Server: Der Prompt verwendet nicht die Einstein-Vertrauensebene.Tableau Studio sendet Ihre Anfrage und eine kleine zufällige Stichprobe von Werten pro Feld direkt an den LLM-Anbieter Ihrer Organisation.Der Schutz personenbezogener Daten, Datenaufbewahrung und Sicherheit werden durch Ihre Vereinbarung mit diesem Anbieter geregelt.

Wenn Sie Tableau Agent in der Standardeinrichtung verwenden, ohne eine benutzerdefinierte Salesforce-Organisation anzubinden, werden Sie mit einer freigegebenen Salesforce-Organisation verbunden, bei der die Einstein-Vertrauensebene vorab aktiviert ist.

### Auf Ihrem Computer gespeicherte Informationen

Tableau Agent speichert den Chatverlauf und merkt sich Details, wie beispielsweise Ihre Einstellungen.Erinnerungen werden in „Eigenes Tableau-Repository/Tableau Agent/.memories“ gespeichert.

### Überprüfen der Ergebnisse

Überprüfen Sie alles, was Tableau Agent erstellt, bevor Sie es verwenden oder freigeben.Das Bearbeiten einer Nachricht im Chat macht Änderungen an Ihrer Arbeitsmappe nicht rückgängig.Um sie zurückzusetzen, verwenden Sie Rückgängig.

## Überprüfung generativer KI-Ergebnisse

Die KI in Tableau ist ein Tool, mit dem Sie schnell Erkenntnisse gewinnen, intelligentere Geschäftsentscheidungen treffen und produktiver arbeiten können.Diese Technologie ist kein Ersatz für menschliches Urteilsvermögen.Letztendlich sind Sie für alle LLM-generierten Ausgaben verantwortlich, die Sie in Ihre Datenanalyse integrieren und mit Ihren Benutzern teilen.

Überprüfen Sie stets, ob die LLM-Ausgabe korrekt und angemessen ist – unabhängig davon, ob es sich dabei um empfohlene Maßnahmen, Berechnungen zur Verwendung in einem Tableau Prep-Schema, zusammengefasste Erkenntnisse für von Ihnen verfolgte Metriken, aus Ihren Daten erstellte Visualisierungen oder Beschreibungen Ihrer Daten-Assets handelt.

Konzentrieren Sie sich auf die Genauigkeit und Sicherheit der Inhalte, bevor Sie sie in Ihre Abläufe, Visualisierungen und Analysen integrieren.

- **Genauigkeit**: Generative KI kann manchmal "halluzinieren" – also Ergebnisse erzeugen, die nicht auf Fakten oder vorhandenen Quellen basieren.Bevor Sie Vorschläge einarbeiten, prüfen Sie, ob die wesentlichen Angaben korrekt sind.Wird beispielsweise die vorgeschlagene Syntax für eine Berechnung von Tableau unterstützt?
- **Voreingenommenheit und Toxizität**: Da KI von Menschen erstellt und auf von Menschen erstellten Daten trainiert wird, kann sie auch Vorurteile gegenüber historisch marginalisierten Gruppen enthalten.In seltenen Fällen können einige Ausgaben schädliche Sprache enthalten.Überprüfen Sie Ihre Ausgaben, um sicherzustellen, dass sie für Ihre Benutzer geeignet sind.
- **Vorbereitung Ihrer Daten**: Holen Sie das Beste aus Tableau Agent heraus, indem Sie Ihre Daten für künstliche Intelligenz optimieren.Wenden Sie diese [Best Practices](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm) an, oder laden Sie geschäftliche Einstellungen in Ihre Arbeitsmappen hoch, damit Tableau Agent in Dashboards Ihren Geschäftskontext verstehen kann.Wenn Sie Tableau Knowledge nutzen, kann Tableau Agent in Dashboards bei der Verarbeitung und Beantwortung von Benutzeranfragen auch globale geschäftliche Einstellungen verwenden.Weitere Informationen finden Sie unter [Verbessern der Antwortqualität für Dashboard-F&A](https://help.tableau.com/current/pro/desktop/de-de/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) und [Über Tableau Knowledge](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm).

Wenn die Ausgabe nicht Ihren Standards oder Geschäftsanforderungen entspricht, müssen Sie sie nicht verwenden.Mit einigen Funktionen können Sie die Antwort direkt bearbeiten, bevor Sie sie auf Ihre Daten anwenden. Sie können auch versuchen, von vorne zu beginnen, um eine weitere Ausgabe zu generieren.Helfen Sie uns, das Ergebnis zu verbessern, und teilen Sie uns mithilfe der Schaltflächen „Daumen hoch“ und „Daumen runter“ (sofern verfügbar) mit, was falsch war, und geben Sie uns Feedback.