---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e7bf46fcd4c969966aa3a15d270b55a931a75f4b0ffb8483b65d6777e17ba05
title: Situationen, in denen Knoten hinzugefügt und erneute Konfigurationen vorgenommen werden sollten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/distrib_when.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfc9c1eb84ef595941e73d18020e1e7c818316fd7f784a4bfa9a48ca3ab7b78b
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[Zum Hauptinhalt springen](#main-content)

# Situationen, in denen Knoten hinzugefügt und erneute Konfigurationen vorgenommen werden sollten

Tableau Server kann je nach Bedarf und den sich ändernden Anforderungen vergrößert und erweitert werden. Im Folgenden finden Sie einige Richtlinien, die Ihnen helfen, herauszufinden, ob Sie Ihrem System weitere Knoten hinzufügen müssen, ob Sie den Server erneut konfigurieren müssen oder ob beides erforderlich ist:

- **Mehr als 100 gleichzeitige Benutzer**: Bei einer benutzerintensiven Bereitstellung (> 100 gleichzeitige Benutzer) ist es wichtig, dass genug VizQL-Prozesse verfügbar sind, ohne dass sie die Handhabungskapazität der Hardware überschreiten. Zudem wird durch Aktivieren des [Gastbenutzerkontos](https://help.tableau.com/v0.0/server/de-de/maintenance_set.htm) von Tableau Server die Anzahl der potenziellen gleichzeitigen Benutzer möglicherweise über die von Ihnen veranschlagte Benutzerliste hinaus erhöht. Die Verwaltungsansicht hilft Ihnen beim Abschätzen. Weitere Informationen finden Sie unter [Aktionen einzelner Benutzer](https://help.tableau.com/v0.0/server/de-de/adminview_user.htm).
- **Übermäßige Verwendung von Extrakten** und **häufige Extraktaktualisierungen**: Extrakte können ein großes Maß an Speicher und CPU-Ressourcen verbrauchen. Es gibt keine Messung, durch die eine Site als extraktintensiv eingestuft wird. Ihre Site kann aufgrund von nur wenigen, äußert großen Extrakten dieser Kategorie genauso wie aufgrund von sehr vielen kleinen Extrakten zugeordnet werden. Bei Sites, deren Extrakte häufig aktualisiert werden (z. B. mehrmals täglich), ist es oft hilfreich, den Hintergrundprozess, durch den die Aktualisierungsaufgaben gehandhabt werden, mehr herauszustellen. Verwenden Sie die Verwaltungsansicht [Hintergrundaufgaben für Extrakte](https://help.tableau.com/v0.0/server/de-de/adminview_backgrnd.htm) zum Anzeigen Ihrer aktuellen Aktualisierungsrate. Bei extraktreichen Sites ist es hilfreich, den Hintergrundprozess auf einem separaten Computer zu isolieren. Weitere Informationen finden Sie im Abschnitt zu Konfigurationen mit zwei Knoten im Thema [Empfohlene Basiskonfigurationen](https://help.tableau.com/v0.0/server/de-de/server_baseline_config.htm#two-node).
- **Abfragelastige Umgebungen**: Wenn die Abfrageleistung bei Arbeitsmappen mit Extrakten langsam ist, kann es die Leistung verbessern und stabilisieren, Knoten zu isolieren, die Abfragen bei Extrakten von VizQL-Prozessen verarbeiten. Weitere Informationen finden Sie unter [Optimieren für extraktabfragelastige Umgebungen](https://help.tableau.com/v0.0/server/de-de/perf_tuning_long_queries_for_extracts.htm).
- **Potenzielle Ausfallzeiten**: Wenn Ihr Serversystem als unternehmenskritisch angesehen wird und ein hohes Maß an Verfügbarkeit benötigt, können Sie es so konfigurieren, dass die Serverprozesse, mit denen Extrakte, das Repository und das Gateway gehandhabt werden, redundant sind.