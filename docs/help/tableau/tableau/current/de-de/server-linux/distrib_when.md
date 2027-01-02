---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9326ae73196fe9a239aa85be89f1d13bd057838612afb8f79e149e623e7ef5b
title: Situationen, in denen Knoten hinzugefügt und erneute Konfigurationen vorgenommen werden sollten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/distrib_when.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8df32047145553e838f87b684927a1dc8edea8e1a06c7672ea74e301ac62b895
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[Zum Hauptinhalt springen](#main-content)

# Situationen, in denen Knoten hinzugefügt und erneute Konfigurationen vorgenommen werden sollten

Tableau Server kann je nach Bedarf und den sich ändernden Anforderungen vergrößert und erweitert werden. Im Folgenden finden Sie einige Richtlinien, die Ihnen helfen, herauszufinden, ob Sie Ihrem System weitere Knoten hinzufügen müssen, ob Sie den Server erneut konfigurieren müssen oder ob beides erforderlich ist:

- **Mehr als 100 gleichzeitige Benutzer**: Bei einer benutzerintensiven Bereitstellung (> 100 gleichzeitige Benutzer) ist es wichtig, dass genug VizQL-Prozesse verfügbar sind, ohne dass sie die Handhabungskapazität der Hardware überschreiten. Zudem wird durch Aktivieren des [Gastbenutzerkontos](https://help.tableau.com/current/server-linux/de-de/maintenance_set.htm) von Tableau Server die Anzahl der potenziellen gleichzeitigen Benutzer möglicherweise über die von Ihnen veranschlagte Benutzerliste hinaus erhöht. Die Verwaltungsansicht hilft Ihnen beim Abschätzen. Weitere Informationen finden Sie unter [Aktionen einzelner Benutzer](https://help.tableau.com/current/server-linux/de-de/adminview_user.htm).
- **Übermäßige Verwendung von Extrakten** und **häufige Extraktaktualisierungen**: Extrakte können ein großes Maß an Speicher und CPU-Ressourcen verbrauchen. Es gibt keine Messung, durch die eine Site als extraktintensiv eingestuft wird. Ihre Site kann aufgrund von nur wenigen, äußert großen Extrakten dieser Kategorie genauso wie aufgrund von sehr vielen kleinen Extrakten zugeordnet werden. Bei Sites, deren Extrakte häufig aktualisiert werden (z. B. mehrmals täglich), ist es oft hilfreich, den Hintergrundprozess, durch den die Aktualisierungsaufgaben gehandhabt werden, mehr herauszustellen. Verwenden Sie die Verwaltungsansicht [Hintergrundaufgaben für Extrakte](https://help.tableau.com/current/server-linux/de-de/adminview_backgrnd.htm) zum Anzeigen Ihrer aktuellen Aktualisierungsrate. Bei extraktreichen Sites ist es hilfreich, den Hintergrundprozess auf einem separaten Computer zu isolieren. Weitere Informationen finden Sie im Abschnitt zu Konfigurationen mit zwei Knoten im Thema [Empfohlene Basiskonfigurationen](https://help.tableau.com/current/server-linux/de-de/server_baseline_config.htm#two-node).
- **Abfragelastige Umgebungen**: Wenn die Abfrageleistung bei Arbeitsmappen mit Extrakten langsam ist, kann es die Leistung verbessern und stabilisieren, Knoten zu isolieren, die Abfragen bei Extrakten von VizQL-Prozessen verarbeiten. Weitere Informationen finden Sie unter [Optimieren für extraktabfragelastige Umgebungen](https://help.tableau.com/current/server-linux/de-de/perf_tuning_long_queries_for_extracts.htm).
- **Potenzielle Ausfallzeiten**: Wenn Ihr Serversystem als unternehmenskritisch angesehen wird und ein hohes Maß an Verfügbarkeit benötigt, können Sie es so konfigurieren, dass die Serverprozesse, mit denen Extrakte, das Repository und das Gateway gehandhabt werden, redundant sind.