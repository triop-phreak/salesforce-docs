---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 639355ef68179618e82665c65b79ef5b85e008247688ddb38c14177706ee3c67
title: Über die Vorschaufunktion von Tableau-Versionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/de-de/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ca5493b6f264595cb8af4856f850012ba6689ad53f0914133a4b9663e3e2c37
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Zum Hauptinhalt springen](#main-content)

# Über die Vorschaufunktion von Tableau-Versionen

Ab April 2025 können [Cloud-Administratoren](https://help.tableau.com/current/online/de-de/cloud_manager_admin.htm) Versionsvorschau-Sites erstellen, um die funktionalen Änderungen in Hauptversionen von Tableau Cloud zu bewerten, bevor sie auf Produktionsumgebungen angewendet werden. In diesem Artikel werden Szenarien beschrieben, in denen das Erstellen einer Versionsvorschau-Site nützlich ist, z. B. für Integrations-, Compliance- und Versionsbereitschaftstests. Außerdem bietet der Artikel eine detaillierte Anleitung zum Erstellen einer Versionsvorschau-Site mithilfe von Tableau Cloud Manager (TCM).

**Hinweis:** Die Versionsvorschau ist ausschließlich für Kunden von Tableau+ verfügbar. Weitere Informationen finden Sie unter [Über Tableau+ Bundle](https://help.tableau.com/current/online/de-de/to_tab_plus_features.htm).

## Erste Schritte

Eine Versionsvorschau-Site ermöglicht Administratoren und berechtigten Benutzern, vor dem Produktions-Upgrade in Tableau Cloud neue und abgeänderte Funktionen zu testen. Diese Sites werden in dedizierten, beschränkt freigegebenen Vorschauumgebungen gehostet und getrennt von den standardmäßigen Tableau Cloud-Sites aktualisiert. Für jede von Ihnen erstellte Vorschau-Site werden 50 Sites berechnet, die Ihnen im Rahmen Ihrer Edition von Tableau+ zur Verfügung gestellt werden.

In folgenden Situationen ist die Erstellung einer Versionsvorschau-Site empfehlenswert:

- **Integrationstest:** Testen Sie Ihre individuellen Konfigurationen und Integrationen mit der neuen Version. Dadurch können Sie sich auf Änderungen vorbereiten und erforderliche Anpassungen vornehmen, bevor diese auf Produktions-Sites angewendet werden.
- **Compliance:** Stellen Sie sicher, dass die Analyseverfahren Ihres Unternehmens den gesetzlichen Standards und internen Richtlinien wie GxP und SOX entsprechen.
- **Release-Bereitschaft:** Erfahren Sie, welche neuen Funktionen verfügbar sind und wie sie funktionieren, um Kommunikations-, Schulungs- und Einführungspläne für Ihre Endbenutzer zu entwickeln.

## Versionsmitteilungen

Cloud- und Site-Administratoren von Versionsvorschau-Sites erhalten zwei Wochen vor der Veröffentlichung und nach Abschluss des Updates produktinterne Benachrichtigungen innerhalb der Vorschau-Site. Die Benachrichtigungen enthalten den vorläufigen Zeitplan für die Versionsveröffentlichung und einen Link zur Tableau Cloud-Hilfedokumentation.

Die Bereitstellung von Versionen auf Versionsvorschau-Sites erfolgt unabhängig vom standardmäßigen Bereitstellungsprozess von Tableau-Versionen. Die Bereitstellung von Hauptversionen auf Versionsvorschau-Sites findet mindestens zwei Wochen vor den standardmäßigen Tableau Cloud-Sites statt. Weitere Informationen zu Kommunikation und Versionsplan von Tableau Cloud finden Sie unter [Tableau Cloud-Systemwartung](https://help.tableau.com/current/online/de-de/to_maintenance_schedule.htm).

## Erstellen einer Versionsvorschau-Site

Cloud-Administratoren können ähnlich wie bei anderen Sites in Ihrem Mandanten eine Versionsvorschau-Site in Tableau Cloud Manager (TCM) erstellen. So können Sie eine Versionsvorschau-Site erstellen:

1. Melden Sie sich in Tableau Cloud Manager als Cloud-Administrator an.
2. Wählen Sie auf der Sites-Seite Neue Site aus.
3. Gehen Sie im Dialogfenster „Neue Site“ zu Site-Speicherort, und wählen Sie im Dropdown-Menü einen Speicherort mit dem Präfix „Release Preview“ (Versionsvorschau) aus. Beispiel: `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/de-de/online/de-de/Img/release_preview_site_location.png)
4. Füllen Sie die restlichen Felder im Dialogfeld aus, und wählen Sie Erstellen aus.

Weitere Informationen zum Verwalten von Sites in TCM finden Sie unter [Hinzufügen, Umbenennen, Löschen und Aktivieren von Sites](https://help.tableau.com/current/online/de-de/cloud_manager_sites.htm).

## Erkunden von Funktionsänderungen mit Tableau Release Navigator

Sie können das Tableau Release Navigator-Dashboard verwenden, um Änderungen zu erkunden, die auf Versionsvorschau-Sites bereitgestellt werden. Die angezeigten Funktionen sind im Dashboard sichtbar, bis die Änderungen in Produktionsumgebungen angewendet werden.

![](/tableau/current/de-de/online/de-de/Img/release_preview_navigator.png)

Gehen Sie folgendermaßen vor, um Funktionen anzuzeigen, die in Versionsvorschau-Websites enthalten sind:

1. Gehen Sie zu den [Tableau Cloud-Versionshinweise](https://help.tableau.com/current/online/de-de/whatsnew_online.htm), und scrollen Sie zum Dashboard Tableau Release Navigator. Beachten Sie, dass die eingebettete Tabelle je nach Zoomstufe Ihres Browsers anders aussehen kann. Für eine bessere Darstellung können Sie das vollständige Dashboard in [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash)anzeigen.
2. Suchen Sie nach \[Release Preview\] am Anfang der Beschreibung jedes Artikels, um die auf Ihrer Vorschau-Site verfügbaren Funktionen anzuzeigen. Aktuelle Informationen in der Versionsvorschau befinden sich im Dashboard ganz oben.
3. Um auf eine Dokumentation zu einer Funktion zuzugreifen, wählen Sie die entsprechende Funktion aus oder bewegen Sie den Mauszeiger darüber. Daraufhin wird eine QuickInfo mit einem Link zum entsprechenden Tableau Cloud-Hilfeartikel angezeigt.
    
    **Hinweis:** Versionsvorschau-Links verwenden eine temporäre URL, z. B `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. In diesen Artikeln werden neue Funktionen beschrieben, die sich laufend ändern können. Endgültige Informationen zu Funktionen nach Produktions-Upgrades finden Sie in der jeweils aktuellen Version der Tableau-Hilfe. Beispiel: `https://help.tableau.com/**current**/online/en-us/<feature_name>`.