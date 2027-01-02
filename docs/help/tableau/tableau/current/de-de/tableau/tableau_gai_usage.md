---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bec014084b7c7b5f75ee9d3147b7ce6ca3aa453f77639954a0bc500003532279
title: Nutzung von KI in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau/tableau_gai_usage.md
canonical_url: https://help.tableau.com/current/tableau/de-de/tableau_gai_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bb03896b18e489b051473239e0ec9412316db07555df85f47885701d1adc91e
description: Explains how AI in Tableau uses Einstein credits, Audit Trail setup, and Data 360 consumption tracking.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Nutzung von KI in Tableau

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Hinweis**: Ab Oktober 2025 verbraucht KI in Tableau keine Einstein-Request-Credits mehr für die KI-Nutzung. Andere Dienste (wie beispielsweise Data 360-Dienste) können weiterhin andere Arten von Guthaben verbrauchen. Weitere Informationen finden Sie unter [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) (Häufig gestellte Fragen zu Einstein Request und Neuigkeiten bei flexiblen Guthabenkarten) sowie unter [Überlegungen zur Abrechnung für Audit und Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5).

Die KI in Tableau wird von der generativen Einstein-KI unterstützt. Um die Vorteile von generativer KI in Tableau voll auszuschöpfen und Zugriff auf die Einstein-Vertrauensebene zu erhalten, müssen Sie mehrere Schritte ausführen – sowohl in Ihrer Salesforce-Organisation als auch auf Ihrer Tableau Cloud-Site.

Während der Einrichtung Ihrer Salesforce-Organisation können Sie Einstein-Datenerfassung und -speicherung („Audit-Trail“) aktivieren, damit Ihre Audit- und Feedback-Daten aus der generativen AI von Einstein in Data 360 gespeichert werden. Dieses optionale Feature ermöglicht es Ihnen, die Nutzung von generativer KI in Ihren Tableau-Sites und Ihrer Salesforce-Organisation zu verfolgen. Wenn aktiviert, verbraucht dieses Feature Data 360-Guthaben. Die Art und Menge der verbrauchten Guthaben hängen von der Lizenz ab, die von Ihrer Organisation erworben wurde.

## Data 360-Guthaben

Guthaben für Data 360 werden nicht direkt durch die Nutzung von KI in Tableau-Features verbraucht. Stattdessen werden diese Guthaben von der Einstein-Vertrauensebene verbraucht, auf der die KI in Tableau aufbaut, und zwar über ein Prüfdatenfeature der generativen KI, (das auch als „Audit Trail“ bezeichnet wird).

Mit Audit Trail können Ihre Informationssicherheitsteams die Funktionen der Einstein-Vertrauensebene überwachen, einschließlich musterbasierter Datenmaskierung und Toxizitätserkennung. Dieses Feature nimmt Data 360-Guthaben (die beim Kauf von KI in Tableau zugewiesen wurden) bei der Aufnahme, Speicherung und Verarbeitung von KI-Nutzungsdaten in Anspruch.

Audit Trail trägt dazu bei, die Sicherheit und Genauigkeit der generierten KI-Antworten aufrechtzuerhalten. Es speichert den Prompt und die Antwort für jeden LLM-API-Aufruf zusammen mit anderen Audit-Daten für maximal 30 Tage in Ihrer Salesforce Data 360-Instanz. Weitere Informationen über die verschiedenen Typen von Prüfdaten, die von dem Audit- und Feedback-Feature der generativen KI erfasst werden, finden Sie unter [Audit- und Feedbackdaten der generativen KI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_about.htm&type=5) in der Salesforce-Hilfe.

Datendienst-Guthaben werden verbraucht, wenn Audit-Trail während eines LLM-API-Aufrufs Daten aufnimmt. 1 LLM-API-Aufruf nimmt 24 Zeilen von Audit Trail-Daten in Data 360 auf und verwendet den Nutzungstyp Batch Data Pipeline (Batch-Daten-Pipeline).

**Hinweis**: Der Verbrauch von Data 360-Guthaben kommt auch aus einem Pool zugeteilter Guthaben. Wenn Sie zum Beispiel einen Bericht mit Audit- und Feedback-Daten aus generativer KI von Einstein generieren, verwendet dieser den Nutzungstyp Data Queries (Datenabfragen) und verbraucht Data 360-Guthaben. Wenn Sie über andere Salesforce Cloud-Features verfügen, die Data 360-Guthaben verbrauchen, kann sich dies ebenfalls auf die verfügbaren Guthaben in Ihrem Pool auswirken. Weitere Informationen finden Sie unter [Abrechenbare Nutzungsarten für Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) und [Zugriff auf Audit- und Feedback-Datenberichte und -Dashboards für die generative KI von Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm&type=5) in der Salesforce-Hilfe.

Wie Sie die Anzahl der Data 360-Guthaben abschätzen können, erfahren Sie unter [Data Cloud-Multiplikatoren](https://www.salesforce.com/data/rates/multipliers/). Weitere Informationen zu den Verwendungsarten für Audit und Feedback finden Sie unter [Überlegungen zur Rechnungsstellung für Audit und Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) in der Salesforce-Hilfe.

Sie können auch Tableau verwenden, um Data 360 abzufragen und Visualisierungen zu Ihren KI-Audit- und Feedback-Daten zu erstellen. Weitere Informationen finden Sie unter [Anzeigen des Verbrauchs von Credits](https://help.tableau.com/current/tableau/de-de/tableau_gai_usage_view.htm).

## Überlegungen zur Rechnungsstellung für KI in Tableau

**Hinweis**: Wenn Sie mehr Details über die KI-Nutzung in Tableau Next erfahren möchten, lesen Sie [Überlegungen zur Abrechnung für Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_usage_types.htm&type=5) im Salesforce-Hilfecenter.

KI in Tableau verwendet die folgenden Typen von Verbrauch bzw. Nutzung. Um Ihren Verbrauch im Blick zu behalten, können Sie die digitale Geldbörse (Digital Wallet) verwenden, ein kostenloses Kontoverwaltungstool in Salesforce Data 360, das nahezu in Echtzeit Verbrauchsdaten für aktivierte Produkte bereitstellt.

Es zeigt Ihnen die Gesamtzahl der verbrauchten Data 360-Guthaben sowie Ihr verbleibendes Restguthaben an. Möglicherweise wird auch noch ein Saldo für Einstein-Anfragen in Ihrer digitalen Geldbörse angezeigt. Ab Oktober 2025 werden Einstein-Anfragen jedoch nicht mehr von KI in Tableau-Funktionen genutzt.

Die digitale Geldbörse bietet auch vorgefertigte Dashboards, die die Anzahl der Benutzer, die Anzahl der Anfragen und andere Details anzeigen. Sie können auch von Tableau aus eine Verbindung zu den Tabellen der digitalen Geldbörse in Data 360 herstellen und Visualisierungen für Ihre Verbrauchsdaten erstellen. Weitere Informationen finden Sie unter [Anzeigen des Verbrauchs von Credits](https://help.tableau.com/current/tableau/de-de/tableau_gai_usage_view.htm).

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>Karte der digitalen Geldbörse</b></td><td><b>Verwendungstyp </b></td><td><b>Beschreibung der Verwendungsart</b></td><td><b>Hinweise</b></td></tr><tr><td>Datendienste</td><td>Batchdaten-Pipeline</td><td><p>Die Nutzung wird basierend auf der Anzahl der Zeilen-Batch-Daten berechnet, die von Data&nbsp;360-Datenströmen über alle Connectoren hinweg verarbeitet werden, mit Ausnahme von strukturierten Daten, die über die interne Datenpipeline aufgenommen werden.</p><p>Weitere Informationen finden Sie unter <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&amp;type=5" target="_blank">Überlegungen zur Rechnungsstellung für Audit und Feedback</a> in der Salesforce-Hilfe.</p></td><td><p>Audit- und Feedback-Daten werden in Data&nbsp;360-Datenströme aufgenommen, und der Verbrauch basiert auf der Menge an aufgenommenen Daten.</p><p>Im Durchschnitt hat jeder Roundtrip zum LLM (Large Language Model) und zurück zur Folge, dass 24&nbsp;Datensätze in Data&nbsp;360 aufgenommen werden.</p><p>Das Volumen der aufgenommenen Daten ist unter den drei Nutzungsarten der Hauptfaktor für den Verbrauch von Credits.</p></td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt