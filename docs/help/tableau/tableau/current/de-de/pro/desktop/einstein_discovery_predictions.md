---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b36b7bee178858767e23d50403b26bfc3e7cf41f488703a53751389741d3d60c
title: Integrieren von Einstein Discovery-Vorhersagen in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecb33ea1f64aa006e3e3234ed0ba7c96fe78591979c7d889890c5ee170c99ec7
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Integrieren von Einstein Discovery-Vorhersagen in Tableau

Zeigen Sie dynamische Vorhersagen aus Einstein Discovery in Ihren Tableau-Ansichten und -Dashboards an. Ab Version 2021.1 von Tableau können Sie folgendermaßen auf die Leistungsfähigkeit der Einstein Discovery-Vorhersagen zugreifen:

- Herstellen einer Verbindung zu der [Einstein Discovery-Analytics-Erweiterung](#Analytic), um in Tableau mit auf Einstein Discovery basierenden Vorhersagemodellen zu interagieren.
- Einbetten von Vorhersagen in eine Tableau-Arbeitsmappe durch Einfügen von generierten [Tabellenberechnungsskripten aus Einstein Discovery](#Access) in berechnete Tableau-Felder in Tableau.
- Stellen Sie Anwendern mit der [Dashboard-Erweiterung Einstein Discovery](#Einstein) dynamische und bedarfsgerechte Vorhersagen auf Basis ihrer Tableau-Daten zur Verfügung.
- Sie können in Tableau Prep [Einstein Discovery-Vorhersageschritte Datenflüssen hinzufügen](https://help.tableau.com/current/prep/de-de/prep_predictions.htm), um Ihre Schemaausgabe mit Vorhersagen und optional Verbesserungen und Top-Faktoren zu bereichern.

**Hinweis**: Eine Einführung in Einstein Discovery in Tableau finden Sie auf der Seite [Einstein Discovery in Tableau](https://www.tableau.com/de-de/products/add-ons/einstein-discovery) und in der [Demo](https://www.tableau.com/de-de/learn/webinars/einstein-discovery-tableau-demo) auf [tableau.com](https://www.tableau.com/de-de/).

## Was ist Einstein Discovery?

Einstein Discovery ist ein Analysetool, das Ihre Datenanalyse mithilfe von Machine Learning-Modellen und umfassender statistischer Analyse durch die Leistungsfähigkeit künstlicher Intelligenz erweitert. Einstein Discovery durchsucht schnell Millionen von Datenzeilen, um wichtige Korrelationen zu finden, Ergebnisse vorherzusagen und Möglichkeiten zur Verbesserung dieser vorhergesagten Ergebnisse vorzuschlagen.

Weitere Informationen zu Einstein Discovery finden Sie im Trail [Gewinnen von Erkenntnissen mit Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home).

**Hinweis**: Einstein Discovery in Tableau wird von [salesforce.com](https://www.salesforce.com/) unterstützt. Schlagen Sie die geltenden Bedingungen in Ihrer Vereinbarung mit [salesforce.com](https://www.salesforce.com/) nach.

## Voraussetzungen für den Zugriff

Zum Konfigurieren und Verwenden von Einstein Discovery-Vorhersagen in Tableau benötigen Sie und alle Personen, die Vorhersagen in einer Tableau-Arbeitsmappe anzeigen möchten, bestimmte Lizenzen, Zugriffe und Berechtigungen in Salesforce und Tableau.

#### Salesforce-Anforderungen

Die Tableau-Integration mit Einstein Discovery wird ab der Tableau-Version 21.1 unterstützt. Die Integration erfordert:

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Anforderung</th><th class="table--plain" style="text-align: left;">Beschreibung</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Salesforce-Lizenz</b></p></td><td class="table--plain"><p>Eine der folgenden Lizenzen:</p><ul><li>Einstein Discovery in Tableau-Lizenz</li><li>Tableau CRM Plus-Lizenz</li><li>Einstein Predictions-Lizenz</li></ul><p>Diese Lizenzen sind gegen Aufpreis verfügbar.</p></td></tr><tr><td class="table--plain"><p><b>Salesforce-Benutzerkonto</b></p></td><td class="table--plain"><p>Konto, das für den Zugriff auf Einstein Discovery konfiguriert ist.</p><p>Wenn Sie die Lizenz "Einstein Discovery in Tableau" verwenden, muss Ihrem Benutzerkonto die Systemberechtigung <b>Einstein Discovery-Empfehlungen über Verbindungs-API</b> zugewiesen sein.</p><p>Wenn Sie die Tableau CRM Plus-Lizenz oder die Einstein Predictions-Lizenz verwenden:</p><ul><li>Um Vorhersagen unter Verwendung bereits eingesetzter Einstein Discovery-Vorhersagen zu erhalten, muss dem Konto die Systemberechtigung <b>Einstein Discovery-Empfehlungen anzeigen</b> zugewiesen sein.</li><li>Zum Erstellen, Bereitstellen und Verwalten von Vorhersagen in Einstein Discovery muss dem Konto die Funktion <b>Einstein Discovery-Berechtigung verwalten</b> zugewiesen sein.</li></ul><p>Informationen über das Konfigurieren von Benutzerkonten finden Sie unter <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Link zum Einrichten der Einstein Discovery-Hilfe in der Salesforce-Hilfe." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Einrichten von Einstein Discovery</a> in der Salesforce-Hilfe.</p></td></tr><tr><td class="table--plain"><p><b>Administratoreinstellungen</b></p></td><td class="table--plain"><p>Salesforce-Administratoren müssen:</p><ul><li><b>Analytics-Erweiterung</b>: Salesforce konfigurieren, um <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">eine verbundene App</a> für Tableau Server zu erstellen <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">(Basic</a>). Nur für Tableau Server erforderlich.</li><li><b>Dashboard-Erweiterung</b>: Fügen Sie die Tableau Server- oder Tableau Cloud-Websitedomäne zur CORS-Zulassungsliste (Salesforce Cross-Origin Resource Sharing) hinzu.</li></ul></td></tr></tbody></table>

#### Tableau-Anforderungen  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">Anforderung</th><th class="table--plain" style="text-align: left;">Beschreibung</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Tableau-Lizenz und -Berechtigungen</b></p></td><td class="table--plain"><p>Autoren, die die Einstein Discovery-Dashboarderweiterung konfigurieren müssen, benötigen eine Creator- oder Explorer-Lizenz und Berechtigungen, mit denen sie Arbeitsmappen bearbeiten und speichern können.</p><p>Creators, Explorer und Viewer müssen beim Konto der Salesforce-Organisation angemeldet sein, um auf Vorhersagen in der Einstein Discovery-Dashboarderweiterung in Tableau zugreifen zu können.</p></td></tr><tr><td class="table--plain"><p><b>Tableau-Benutzerkonto</b></p></td><td class="table--plain"><p>In Tableau Cloud und Tableau Server können Benutzer Salesforce-Benutzerkontoanmeldeinformationen zusammen mit ihrem Tableau-Benutzerkonto speichern.</p></td></tr><tr><td class="table--plain"><p><b>Administratoreinstellungen</b></p></td><td class="table--plain"><p>Tableau Server-Administratoren müssen Tableau Server für OAuth konfigurieren (ermöglicht den Zugriff auf Vorhersagen aus Tableau). Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/config_einstein_extensions.htm" target="_blank">Konfigurieren der Einstein Discovery-Integration</a> in der Tableau Server-Hilfe.</p><p>Damit Benutzer Vorhersagen in veröffentlichten Tabellenberechnungen sehen können, müssen Tableau Server-Administratoren Analyse-Erweiterungen für die Site aktivieren. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/config_r_tabpy.htm" target="_blank">Konfigurieren einer Verbindung mit Analyse-Erweiterungen</a> in der Tableau Server-Hilfe.</p><p>Weitere Informationen zur Tableau Server-Konfiguration finden Sie unter <a href="https://help.tableau.com/current/server/de-de/config_einstein_extensions.htm" target="_blank">Konfigurieren der Einstein Discovery-Integration (Tableau Server)</a>.</p><p>Weitere Informationen zur Tableau Cloud-Konfiguration finden Sie unter <a href="https://help.tableau.com/current/online/de-de/config_einstein_extensions.htm" target="_blank">Konfigurieren der Einstein Discovery-Integration (Tableau Cloud)</a>.</p></td></tr></tbody></table>

## Unterstützung für Analytics-Erweiterungen für Einstein Discovery-Vorhersagen

Einstein Discovery in Tableau liefert vertrauenswürdige und intuitive Vorhersagen und Verbesserungen aus Einstein Discovery für jeden Tableau-Benutzer Ihrer gesamten Organisation. Autoren von Arbeitsmappen können Visualisierungen und Dashboards erstellen und freigeben, die Vorhersagen aus Vorhersagemodellen, die in Salesforce [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5) bereitgestellt werden, dynamisch integrieren.

Autoren können die Einstein Discovery-Analytics-Erweiterung zur Verwendung in einer Arbeitsmappe einrichten und dann auf Einstein Discovery basierende Vorhersagen mithilfe von berechneten Feldern direkt in Tableau einbetten.

![Ein Dialogfeld mit einer Meldung zur Verbindungsherstellung mit Einstein Discovery.](/tableau/current/de-de/pro/desktop/de-de/Img/external_analytics_05.png)

### Zugriff auf Einstein Discovery-Vorhersagen in berechneten Tableau-Feldern

Wenn Tableau mit der Einstein Discovery-Analytics-Erweiterung verbunden ist, können Sie Vorhersagen direkt in berechnete Felder einbetten. Verwenden Sie in Salesforce den Modell-Manager, um ein Tableau-Tabellenberechnungsskript automatisch zu generieren. Fügen Sie anschließend dieses Skript in ein berechnetes Feld für die Verwendung in einer Tableau-Arbeitsmappe ein. Das Skript zur Tabellenberechnung greift auf in Salesforce bereitgestellte Vorhersagemodelle zu, indem es die Vorhersage-ID aufruft und die für das Modell erforderlichen Daten übergibt.

![Ein Code-Snippet mit einem Skript, mit dem ein Prognosemodell für pünktliche Lieferung definiert wird.](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_calcfieldscript.png)

Sie können mit Vorhersagen angereicherte Visualisierungen in Tableau Desktop, Tableau Cloud oder Tableau Server erstellen oder im Web veröffentlichen.

Weitere Informationen finden Sie unter [Einstein Discovery](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm#Einstein2) in [Übergeben von Ausdrücken mit Analyse-Erweiterungen](https://help.tableau.com/current/pro/desktop/de-de/r_connection_manage.htm).

## Einstein Discovery-Dashboarderweiterung in Tableau

Integrieren Sie bei Bedarf interpretierbare Vorhersagen aus Einstein Discovery in Tableau-Dashboards. Die Autoren können Arbeitsblätter und das Dashboard erstellen und dann die Einstein Discovery-Dashboarderweiterung so konfigurieren, dass sie eine ausgewählte Einstein Discovery-Vorhersagedefinition verwendet, die die im Dashboard verfügbaren Quelldaten für Vorhersagen nutzt. Dashboardbetrachter und -benutzer können in der Tableau-Visualisierung auf verschiedene Markierungen klicken, um sich Vorhersagen anzusehen.

![Beispiel eines Dashboards mit Vorhersagen von Einstein Discovery](/tableau/current/de-de/pro/desktop/de-de/Img/EDpredictions_dashext_intro.gif)

Weitere Informationen finden Sie unter [Erkunden von Vorhersagen in Tableau mit der Einstein Discovery-Dashboarderweiterung](https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_dashboard_extension.htm).

## Andere Artikel in diesem Abschnitt