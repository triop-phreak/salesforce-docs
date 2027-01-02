---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fd33b6c52bdb95221ae1074193aaf1a6e4b3a4dcc53af9db5c210b7c1958477
title: Optimieren der Bridge-Aktualisierungsleistung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aaf2bab3502b8b25f819e3924d54e95bee16b9a53c7dd2b241d31a69100b142c
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Optimieren der Bridge-Aktualisierungsleistung

Tableau Bridge unterstützt Extraktaktualisierungen von veröffentlichten Datenquellen und eingebetteten Datenquellen. Veröffentlichte Datenquellen ermöglichen es Ihnen, die Zielgruppe für Ihre Datenanalyse in Ihrem Unternehmen auszuweiten. Eingebettete Datenquellen werden in einer Arbeitsmappe gespeichert und können leicht geteilt werden, ohne dass die Datenquelle separat freigegeben werden muss.

Sowohl veröffentlichte Datenquellen als auch eingebettete Datenquellen haben Vorteile. Im Allgemeinen eignet sich die Aktualisierung einer veröffentlichten Datenquelle über Bridge am besten für Aktualisierungsaufgaben mit einer langen Laufzeit. Die Aktualisierung einer eingebetteten Datenquelle über Bridge eignet sich am besten für Aktualisierungsaufgaben mit einer kurzen Laufzeit und für integrierte Datenquellen.

Die folgende Tabelle zeigt einige Empfehlungen für die Wahl zwischen veröffentlichten Datenquellen und eingebetteten Datenquellen basierend auf der Leistung bei Verwendung von Bridge.

**Hinweis**: Die Leistung kann je nach verwendeter Hardware und Infrastruktur variieren.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>Verwenden einer veröffentlichten Datenquelle </b></td><td><b>Verwenden einer eingebetteten Datenquelle</b></td></tr><tr><td>Das Veröffentlichen von Datenquellen ist ein Schritt in Richtung Zentralisierung der Datenverwaltung. Sie können die Datenquelle mit mehreren Arbeitsmappen freigeben und Richtlinien erstellen, mit dem Ziel, dass die Datenquelle möglichst wenig verbreitet wird und Benutzern dabei geholfen werden soll, die richtigen Daten für ihre Arbeit zu finden. Weitere Informationen zu veröffentlichten Datenquellen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/publish_datasources_about.htm">Best Practices für veröffentlichte Datenquellen</a>.</td><td>Sie möchten die Datenquellen nicht freigeben. Die Daten sind nur innerhalb der Arbeitsmappe verfügbar, andere Benutzer können keine Verbindungen zu den Daten herstellen.</td></tr><tr><td>Beim Herstellen einer Verbindung zu einer integrierten Datenquelle, die nur private Netzwerkverbindungen umfasst oder bei der neben privaten Netzwerkverbindungen nur einfache öffentliche Verbindungen vorhanden sind.</td><td>Die eingebettete Datenquelle beinhaltet große Datensätze aus einer öffentlichen Netzwerkdatenquelle und kurz laufende Aufgaben aus privaten Netzwerkverbindungen.</td></tr><tr><td>Bei Aktualisierungsaufgaben mit langer Laufzeit&nbsp;– und abhängig von Ihrer Bridge-Bereitstellung&nbsp;– kann eine veröffentlichte Datenquelle eine bessere Leistung erbringen.</td><td><p>Für Aktualisierungsaufgaben mit einer kurzen Laufzeit. Die Verwendung eingebetteter Datenquellen bietet möglicherweise keine optimale Leistung, wenn die Aktualisierungsdauer für Ihre Datenquelle bei einer vorhandenen veröffentlichten Datenquelle oder Arbeitsmappe mit direkten Datenverbindungen voraussichtlich mehr als 10&nbsp;Minuten beträgt.</p><p>Um sicherzustellen, dass Aktualisierungsaufgaben mit langer Ausführungsdauer nicht sämtliche Systemressourcen in Anspruch nehmen und Aktualisierungen anderer Extrakte in Ihrer Site verhindern, erzwingt Tableau Cloud ein Zeitlimit von maximal 120&nbsp;Minuten für Aktualisierungsaufgaben. Siehe <a href="https://help.tableau.com/current/online/de-de/schedule_add.htm">Zeitüberschreitungslimit für Extraktaktualisierungen</a>.</p></td></tr></tbody></table>

## Fehlerbehebung bei der Extraktaktualisierung einer eingebetteten Datenquelle

Wenn eine Aktualisierungsaufgabe das Zeitlimit überschreitet, können Sie versuchen, das Problem auf eine der folgenden Weisen zu beheben.

- Reduzieren Sie die Größe der Extrakte. Weitere Informationen finden Sie unter [Optimieren für Extrakte](https://help.tableau.com/current/server/de-de/perf_optimize_extracts.htm).
- Bei Verwendung einer vollständigen Aktualisierung kann in manchen Fällen der Umstieg auf inkrementelle Aktualisierung hilfreich sein. Weitere Informationen finden Sie unter [Einhalten des Zeitüberschreitungslimits](https://help.tableau.com/current/online/de-de/schedule_add.htm).
- Konvertieren Sie die eingebettete Datenquelle in eine veröffentlichte Datenquelle.