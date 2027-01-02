---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1f89fa748022c8ad42ac5d62d704ac2253b26adb23a413c873c7e86a0587238
title: Tableau Prep Conductor
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/de-de/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14d8bf9f187d13d2b8cc2b84e38cb6b96945d38349587f871233b1b26e48977a
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor ermöglicht es Ihnen, die Planungs- und Verfolgungsfunktionalität in Tableau Cloud zu nutzen, um Ihre Schemas automatisch auszuführen und die Schemaausgabe zu aktualisieren. Tableau Prep Conductor ist Teil von Datenmanagement und muss aktiviert werden, um die Ausführung Ihrer Schemata zu planen.

**Hinweis**: Datenmanagement ist nur noch erforderlich, wenn Sie Schemata nach einem Zeitplan ausführen oder E-Mail-Benachrichtigungen einrichten möchten. Sie benötigen keine Datenmanagement\-Lizenz zum Veröffentlichen und manuellen Ausführen von Schemata im Web. Als Creator können Sie Schemata auch direkt auf Ihrem Server erstellen und bearbeiten. Weitere Informationen zum Erstellen von Schemata im Web finden Sie unter [Tableau Prep im Web](https://help.tableau.com/current/online/de-de/prep_web_auth.htm).

In Tableau Prep Builder erstellte Schemas müssen in Tableau Cloud veröffentlicht werden, bevor sie zur Ausführung geplant werden können. Das Veröffentlichen von Schemata ist ähnlich wie das Veröffentlichen von Datenquellen und Arbeitsmappen. Sie können Dateien mit dem Schema packen oder eine direkte Verbindung zu Datenquellen angeben, um die Schemaeingabe bei Datenänderungen zu aktualisieren. Wenn Ihr Schema eine Verbindung zu Datenbanken herstellt, geben Sie den Authentifizierungstyp an und legen Sie die Anmeldeinformationen für den Zugriff auf die Daten fest.

Sie können ein Schema auch veröffentlichen, um ihn für andere freizugeben oder im Internet weiter zu bearbeiten. Veröffentlichen Sie z. B. ein unvollständiges Schema in Tableau Cloud und öffnen Sie das Schema dann im Internet im Bearbeitungsmodus, um weiter daran zu arbeiten. Sie können auch ein Schema mit nur Eingabeschritten (die ordnungsgemäß konfiguriert sind) erstellen und es für Kollegen freigeben, die das Schema dann auf ihre Computer herunterladen und ihre eigenen Schemas erstellen und veröffentlichen können.

Damit Schemas ausgeführt werden können, müssen sie Ausgabeschritte enthalten und dürfen keine Fehler oder inkompatiblen Funktionen aufweisen. Weitere Informationen zum Veröffentlichen eines Schemas finden Sie unter [Veröffentlichen eines Schemas in Tableau Server oder Tableau Cloud](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm). Weitere Informationen zur Inkompatibilität finden Sie unter [Versionskompatibilität mit Tableau Prep](https://help.tableau.com/current/prep/de-de/prep_conductor_compatibility.htm).

Die folgende Tabelle zeigt die Schemaverwaltungsfunktionen, die mit und ohne aktiviertem Datenmanagement und Tableau Prep Conductor verfügbar sind.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> mit aktiviertem Tableau Prep Conductor</th><th>Kein <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></th></tr><tr><td><ul><li><p>Sie können Details zu Ihrem Schema anzeigen und überwachen, einschließlich der jüngsten Aktivitäten auf den <span class="uicontrol">Inhaltsseiten</span> .</p></li><li>Bearbeiten Sie Ihr Schema (ab Version 2020.4).</li><li><p>Sehen Sie sich die Ergebnisse der Schemaausführungen und Fehler auf der Registerkarte <span class="uicontrol">Ausführungsverlauf</span> an.</p></li><li><p>Verwenden Sie <span class="uicontrol">Verwaltungsansichten</span>, um Server- und Site-Aktivitäten zu überwachen, einschließlich einer neuen Ansicht, die den Verlauf der Schemaleistung verfolgt.</p></li><li><p>Führen Sie Schemata mithilfe der REST-API aus</p></li><li><p>Zeigen Sie detaillierte Warnmeldungen für fehlgeschlagene Schemaausführungen an.</p></li><li><p>Richten Sie E-Mail-Benachrichtigungen ein, um Schemaeigentümern mitzuteilen, dass und warum das Schema nicht ausgeführt werden konnte.</p><p>Weitere Informationen zum Einrichten von Warnungen finden Sie unter <a href="https://help.tableau.com/current/online/de-de/prep_conductor_monitor_flow.htm">Überwachen der Schemaintegrität und -leistung</a>.</p></li></ul></td><td><ul><li><p>Zeigen Sie die Details zu Ihrem Schema sowie die jüngsten Aktivitäten auf den <span class="uicontrol">Inhaltsseiten</span> an.</p></li><li><p>Bearbeiten Sie Ihr Schema (ab Version 2020.4).</p></li><li><p>Auf der Registerkarte <span class="uicontrol">Verbindungen</span> können Sie Ihre Verbindungen anzeigen und bearbeiten.</p></li></ul></td></tr></tbody></table>

## Aktivieren von Tableau Prep Conductor in Tableau Cloud

Nachdem Sie Datenmanagement erworben und lizenziert haben, müssen Sie Prep Conductor in Tableau Cloud aktivieren. Weitere Informationen finden Sie unter [](https://help.tableau.com/current/online/de-de/prep_conductor_configure_online)[Aktivieren von Tableau Prep Conductor in Ihrer Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/prep_conductor_configure_online.htm) und [Lizenzieren von Datenmanagement](https://help.tableau.com/current/online/de-de/dm_license.htm).

## Andere Artikel in diesem Abschnitt