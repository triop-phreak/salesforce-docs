---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c034d7cb09d7c20291cb814e4ac3cb4bc0a1ede9e1509e0850e6c4b4363628e8
title: Übersicht über Optionen für Sicherheit auf Zeilenebene in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rls_options_overview.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rls_options_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb1235f1f0cfaee9da3a2517acd5cc9e74d54450caec111710f0f0fe3ccd8548
description: Overview and comparison of row-level security options in Tableau.
---
[Zum Hauptinhalt springen](#main-content)

# Übersicht über Optionen für Sicherheit auf Zeilenebene in Tableau

Manchmal möchten Sie Daten basierend auf dem Benutzer filtern, der sie anfordert. Beispiel:

- Sie möchten, dass regionale Vertriebsmitarbeiter nur die Verkaufszahlen für ihre Region sehen.
- Sie möchten, dass Vertriebsmanager Statistiken nur für Vertriebsmitarbeiter sehen, die ihnen Bericht erstatten.
- Sie möchten, dass Schüler Visualisierungen nur basierend auf ihren eigenen Testergebnissen sehen.

Ein Ansatz zum Filtern von Daten auf diese Weise wird als "Sicherheit auf Zeilenebene" (Row-Level Security, RLS) bezeichnet. Es gibt mehrere Methoden, um Sicherheit auf Zeilenebene sowohl innerhalb als auch außerhalb von Tableau zu realisieren – jede davon mit ihren eigenen Vor- und Nachteilen.

## Erstellen eines Benutzerfilters und manuelles Zuweisen von Benutzern zu Werten

Am einfachsten lässt sich Sicherheit auf Zeilenebene in Tableau mittels eines Benutzerfilters realisieren, in dem Sie Benutzer manuell Werten zuordnen. So können Sie beispielsweise einen Benutzer namens "Alice" manuell dem Wert "Ost" zuordnen – dann sieht dieser Benutzer nur Zeilen in der Datenquelle, in denen die Spalte "Region" den Wert "Ost" hat.

Diese Methode ist praktisch, bringt jedoch einen hohen Wartungsaufwand mit sich, und auf Sicherheit muss besonders geachtet werden. Die Sicherheit muss hier pro Arbeitsmappe implementiert werden, und wenn sich Ihre Benutzerbasis ändert, müssen Sie den Filter aktualisieren und die Datenquelle neu veröffentlichen. Wenn Sie ein Asset mit diesem Typ von Benutzerfilter veröffentlichen, müssen Sie Berechtigungen festlegen, damit Benutzer es nicht speichern oder herunterladen können, um dann den Filter zu entfernen und so Zugriff auf alle Daten zu erhalten.

Weitere Informationen finden Sie unter [Erstellen eines Benutzerfilters und manuelles Zuweisen von Benutzern zu Werten](https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters_create.htm#create-user-filter) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung.

## Erstellen eines dynamischen Filters mithilfe eines Sicherheitsfelds in den Daten

Mit dieser Methode erstellen Sie ein berechnetes Feld, das den Prozess der Zuordnung von Benutzern zu Datenwerten automatisiert. Für diese Methode ist es erforderlich, dass die zugrunde liegenden Daten die Sicherheitsinformationen enthalten, die Sie für die Filterung verwenden möchten. So könnten Sie beispielsweise mithilfe eines berechneten Felds, der Funktion USERNAME() und einer Spalte namens "Manager" in der Datenquelle ermitteln, ob der Benutzer, der die Ansicht anfordert, ein Manager ist, und die Daten in der Ansicht entsprechend anpassen.

Da die Filterung auf Datenebene definiert ist und durch das berechnete Feld automatisiert wird, ist diese Methode sicherer als das manuelle Zuordnen von Benutzern zu Datenwerten. Wenn Sie ein Asset mit diesem Typ von Benutzerfilter veröffentlichen, müssen Sie Berechtigungen festlegen, damit Benutzer es nicht speichern oder herunterladen können, um dann den Filter zu entfernen und so Zugriff auf alle Daten zu erhalten.

Weitere Informationen finden Sie unter [Erstellen eines dynamischen Filters mithilfe eines Sicherheitsfelds in den Daten](https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters_create.htm#dynamic) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung.

## Verwenden einer Datenrichtlinie

Ab Tableau 2021.4 können Benutzer mit einer Creator-Lizenz – wenn Datenmanagement in Tableau Server oder Tableau Cloud aktiviert ist – Sicherheit auf Zeilenebene über Datenrichtlinien für virtuelle Verbindungen implementieren. Da virtuelle Verbindungen zentralisiert und wiederverwendbar sind, können Sie Sicherheit auf Zeilenebene für jede Verbindung an einer einzigen Stelle sicher und geschützt für alle Inhalte verwalten, die diese Verbindung verwenden.

Im Gegensatz zu den oben genannten Lösungen für Sicherheit auf Zeilenebene in Tableau birgt diese Methode nicht das gleiche Risiko, dass Informationen offen gelegt werden könnten, wenn ein Autor es versäumt, die Berechtigungen für die Arbeitsmappe oder Datenquelle ordnungsgemäß abzusichern, da die Richtlinie auf dem Server für jede Abfrage durchgesetzt wird.

Sicherheit auf Zeilenebene durch Datenrichtlinien für virtuelle Verbindungen wurde entwickelt, um die Schwächen anderer Sicherheitslösungen auf Zeilenebene zu beheben. Wir empfehlen diese Lösung in den meisten Situationen, in denen sie eine Option darstellt.

Weitere Informationen zu Sicherheit auf Zeilenebene mithilfe von Datenrichtlinien für virtuelle Verbindungen finden Sie unter [Informationen zu virtuellen Verbindungen und Datenrichtlinien](https://help.tableau.com/current/server-linux/de-de/dm_vconn_overview.htm).

## Verwenden von vorhandenen RLS-Mechanismen in der Datenbank

Viele Datenquellen verfügen über integrierte Mechanismen für RLS. Wenn Ihre Organisation bereits Anstrengungen unternommen hat, um RLS in einer Datenquelle zu implementieren, können Sie möglicherweise die Vorteile Ihrer vorhandenen RLS-Lösung nutzen.

Es ist nicht notwendigerweise einfacher oder besser, ein integriertes RLS-Modell zu implementieren, anstatt eines speziell für Tableau ausgelegt neu zu erstellen. Diese Techniken werden meist genutzt, wenn eine Organisation bereits in diese Technologien investiert hat und die Investition bestmöglich ausnutzen möchte, oder wenn die gleichen Sicherheitsrichtlinien außer in Tableau auch auf andere Datenbankclients angewendet werden sollen.

Der Hauptvorteil der Verwendung von integrierter RLS besteht darin, dass die Administratoren ihre Datensicherheitsrichtlinie an einem zentralen Ort implementieren und steuern können: in ihren Datenbanken.

Weitere Informationen finden Sie unter [Sicherheit auf Zeilenebene in der Datenbank](https://help.tableau.com/current/server-linux/de-de/rls_datasource.htm).

## Vergleich der Optionen für Sicherheit auf Zeilenebene

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 16%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 28%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">RLS-Option</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ist nützlich, wenn</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vorteile</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nachteile</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Manueller Benutzerfilter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Sie einen Machbarkeitsnachweis durchführen oder die Benutzerfilterfunktionalität testen</li><li>Sie eine statische Arbeitsmappe erstellen, die von einer sich nicht ändernden Benutzergruppe verwendet wird</li><li>Sie wissen, welche Risiken falsch festgelegte Berechtigungen für die Sicherheit Ihrer Daten darstellen</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Einfach im kleinen Maßstab</li><li>Leicht verständliche Zuordnung</li><li>Gut für Testzwecke</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Hoher Wartungsaufwand</li><li>Wenn sich die Benutzerbasis ändert, müssen Sie Filter aktualisieren und erneut veröffentlichen</li><li>Berechtigungen müssen sicher gestaltet werden, um zu verhindern, dass Benutzer ungefilterte Daten sehen</li><li>Muss in jeder Arbeitsmappe repliziert werden</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dynamischer Benutzerfilter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Sie haben keine <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>-Lizenz</li><li>Die Daten Informationen enthalten, die Sie zum Filtern verwenden können</li><li>Sie wissen, welche Risiken falsch festgelegte Berechtigungen für die Sicherheit Ihrer Daten darstellen</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Relativ einfach einzurichten</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Berechtigungen müssen sicher gestaltet werden, um zu verhindern, dass Benutzer ungefilterte Daten sehen</li><li>Muss in jeder Arbeitsmappe oder Datenquelle repliziert werden</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Datenrichtlinie</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Sie haben eine <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>-Lizenz</li><li>Die Daten Informationen enthalten, die Sie zum Filtern verwenden können</li><li>Es wichtig ist, dass die Datensicherheit leicht und einfach ist</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Zentralisiert</li><li>Sicher</li><li>Geringer Wartungsaufwand</li><li>Die Zuständigkeiten für Sicherheit und Analysen voneinander getrennt werden können</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li><span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>-Lizenz erforderlich</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">RLS in der Datenbank</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Ihre Datenbank verfügt über einen vorhandenen RLS-Mechanismus, der in die Datenbank integriert ist</li><li>Sie keine Extrakte verwenden</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Kann bereits in die Datenbank Ihres Unternehmens integriert sein</li><li>Richtlinien können auf andere Datenbankclients als Tableau angewendet werden</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Muss Live-Abfragen verwenden</li><li>Kann Einschränkungen oder Erfordernisse haben. Ihr IT-Team diese identifizieren kann</li></ul></td></tr></tbody></table>

## Welche Option für Sicherheit auf Zeilenebene sollte ich verwenden?

<table style="width: 100%;"><colgroup><col style="width: 45%;"><col style="width: 10%;"><col style="width: 45%;"></colgroup><tbody><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Verfügt Ihre Organisation über eine bevorzugte RLS-Lösung in der Datenbank, die für dieses Projekt funktioniert?</td><td style="text-align: center;">→ Ja →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Siehe <a href="https://help.tableau.com/current/server-linux/de-de/rls_datasource.htm" class="xref">Sicherheit auf Zeilenebene in der Datenbank</a></td></tr><tr><td><p style="text-align: center;">↓ Nein ↓<br></p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;"><p>Haben Sie eine <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span>-Lizenz?</p></td><td style="text-align: center;">→ Ja →</td><td style="padding-left: 6px;padding-right: 6px;padding-top: 6px;padding-bottom: 6px;background-color: #f5f5f5;">Siehe <a href="https://help.tableau.com/current/server-linux/de-de/dm_vconn_overview.htm" class="xref">Informationen zu virtuellen Verbindungen und Datenrichtlinien</a></td></tr><tr><td><p style="text-align: center;">↓ Nein ↓</p></td><td style="text-align: center;">&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;">Handelt es sich um einen Machbarkeitsnachweis, einen einfachen Benutzerfiltertest oder eine statische Arbeitsmappe mit einer sich nicht ändernden Benutzerbasis?</td><td style="text-align: center;">→ Ja →</td><td style="background-color: #f5f5f5;">Siehe <a href="https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters_create.htm#create-user-filter" target="_blank">Verwenden eines manuellen Benutzerfilters</a></td></tr><tr><td><p style="text-align: center;">↓ Nein ↓</p></td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td style="background-color: #f5f5f5;"><p>Siehe <a href="https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters_create.htm#dynamic" target="_blank">Verwenden eines dynamischen Benutzerfilters</a></p></td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>