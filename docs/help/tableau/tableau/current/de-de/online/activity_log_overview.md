---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96dafb10838b724c420e960bc08c0eb61e4b4252695af4708583dcb7a824873a
title: Aktivitätsprotokoll
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/de-de/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fdf465ffbd19c17f1e65fb729098384751f34bf86c546f6de9e1f4272a934a4
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktivitätsprotokoll

> [!TIP]
> 
> **Wichtig:** Zwischen dem 16. und dem 31. März 2026 wurde das Aktivitätsprotokoll-Feature in Tableau Cloud zu Hyperforce migriert.Details zu erforderlichen Richtlinienaktualisierungen und neuen Ordnerstrukturen finden Sie unter [Über die Hyperforce-Migration](https://help.tableau.com/current/online/de-de/activity_log_setup.htm#hyperforce-migration).

Tableau Cloud zeichnet Ereignisprotokolle für Mandanten- und Site-Aktivitäten in Form von JSON-Textdateien auf.Wie Sie auf die Protokolle zugreifen können, wie oft diese aktualisiert werden und wie lange Daten aufbewahrt werden, hängt von Ihrer Lizenzedition ab.Weitere Informationen finden Sie unter [Häufigkeit der Ereignisaktualisierung und Dauer der Datenaufbewahrung](#update-frequency-and-data-retention).

Sie können diese Protokolle für Folgendes verwenden:

- **Ereignisdaten anzeigen und analysieren:** Greifen Sie auf detaillierte Ereignisdaten für Tableau Cloud zu, mit denen Compliance-Informationen erfasst und Aktivitäten auf Ihren Mandanten und Sites nachverfolgt werden.Alle Ereignisse enthalten einen Zeitstempel und die ID des Akteurs sowie – wenn relevant – die ID des betroffenen Inhalts.
- **Änderungen bei Berechtigungen prüfen:** Verfolgen und prüfen Sie Berechtigungsänderungen, wie zum Beispiel das Hinzufügen oder Entfernen von Benutzern zu bzw. aus einer Gruppe, das Verschieben von Inhalten zwischen Projekten sowie das explizite Ändern von Inhaltsberechtigungen.Dies ist von entscheidender Bedeutung, um solide Kontrollen für Compliance-Zwecke implementieren zu können.
- **Erkenntnisse für Admins ergänzen:** Ergänzen Sie die Informationen, die von „Erkenntnisse für Admins“ und Verwaltungsansichten bereitgestellt werden, um Site-Aktivitäts- und Nutzungsmetriken zu verfolgen.Sie können Aktivitätsprotokolldaten mit Überwachungstools (wie Splunk oder Amazon EventBridge) integrieren, um Protokollfelder abzufragen und Fragen zu beantworten, wie zum Beispiel welche 10 Aktionen ein Benutzer zuletzt durchgeführt hat, wer zuletzt ein Ereignis an einem Inhalt ausgeführt hat und was für eine Aktion zuletzt an einem Inhalt vorgenommen wurde.Aktivitätsprotokolldaten können auch zur Analyse in Cloud Data Warehouses (wie Snowflake, Data Bridge und Google BigQuery) importiert werden.

Wenn Sie über eine Tableau Enterprise- oder Tableau+-Lizenz verfügen, können Sie auf Entitäts-Snapshots auch über die Tableau Cloud Manager-REST API zugreifen.Dies ist ein separater Datentyp, der den vollständigen Status der Inhalte, Benutzer und Beziehungen Ihrer Site zu einem bestimmten Zeitpunkt erfasst.Entitäts-Snapshots sind über die Aktivitätsprotokoll-S3-Integration nicht verfügbar.Weitere Informationen finden Sie unter [Verwenden von Entitäts-Snapshots](https://help.tableau.com/current/online/de-de/activity_log_entity_snapshots.htm).

## Zugriff auf Aktivitätsprotokollereignisse

Bevor Sie mit dem Aktivitätsprotokoll loslegen, ist es wichtig, die verschiedenen Ereignistypen in Tableau Cloud zu verstehen und wie Sie darauf zugreifen.

### Mandantenereignisse

Mandantenereignisse zeichnen Änderungen auf, die in Tableau Cloud Manager (TCM) stattfinden.Zu solchen Ereignissen gehören Aktivitäten wie das Zuweisen von Benutzer-Site-Rollen, das Ändern von Kapazitätslimits für Site-Rollen und das Überwachen des Lizenzverbrauchs über mehrere Sites hinweg.Benutzer mit einer Cloud-Administrator-Rolle können Mandantenereignisse mithilfe der Plattform-Daten-Methoden in der TCM-REST API abrufen.Weitere Informationen dazu finden Sie unter [Plattform-Daten](https://help.tableau.com/current/api/cloud-manager/de-de/docs/platform_data.html) in der TCM-REST API-Referenz.

Eine vollständige Liste der Mandantenereignisse finden Sie in der [Referenz zum Mandantenereignistyp im Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_tenant_schema.htm).

### Site-Ereignisse

Site-Ereignisse zeichnen Änderungen auf, die innerhalb von Tableau-Sites stattfinden.Zu solchen Ereignissen gehören Aktivitäten wie erfolgreiche und fehlgeschlagene Anmeldungen, Berechtigungsänderungen und Benutzerinteraktionen mit Inhalten.

Es gibt zwei Wege, über die Sie Site-Ereignisse abrufen können:

- **TCM-REST API:** Verwenden Sie die Plattform-Daten-Methoden.Sie müssen ein Cloud-Administrator sein, um diese API verwenden zu können.Weitere Informationen dazu finden Sie unter [Plattform-Daten](https://help.tableau.com/current/api/cloud-manager/de-de/docs/platform_data.html) in der TCM-REST API-Referenz.
- **Amazon S3:** Konfigurieren Sie das Aktivitätsprotokoll so, dass Protokolldaten zur Analyse an einen Amazon S3-Bucket (Simple Storage Service) gesendet werden.Weitere Information finden Sie unter [Einrichten des Aktivitätsprotokolls](https://help.tableau.com/current/online/de-de/activity_log_setup.htm).

Eine vollständige Liste der Site-Ereignisse finden Sie in der [Referenz zum Site-Ereignistyp im Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_schema.htm).

## Häufigkeit der Ereignisaktualisierung und Dauer der Datenaufbewahrung

Je nach Ihrer Lizenz gibt es unterschiedliche Werte für die Häufigkeit der Protokollaktualisierung und die Dauer der Datenaufbewahrung.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (Standard)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise und Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Zugriffsmethode</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud Manager-REST&nbsp;API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Cloud Manager-REST&nbsp;API</p><p>Vom Kunden verwalteter Amazon&nbsp;S3-Bucket</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Aktualisierungshäufigkeit</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1&nbsp;Tag*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Weniger als 15 Minuten</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Datenaufbewahrung</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14&nbsp;Tage</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365&nbsp;Tage</p><ul><li><p>Die Datenaufbewahrung für Plattform-Daten-Methoden der TCM-REST-API startete am 2.&nbsp;Dezember&nbsp;2025.Wenn Sie ein Upgrade von einer Tableau-Lizenz auf eine Enterprise- oder Tableau+-Lizenz durchführen, erhalten Sie Zugriff auf Verlaufsdaten für einen Zeitraum von bis zu 365 Tage.</p></li><li><p>Wie lange Daten in Amazon&nbsp;S3 aufbewahrt werden, richtet sich nach der Konfiguration des S3-Lebenszyklus Ihres Buckets.Weitere Informationen finden Sie in der AWS-Hilfe unter <a href="https://docs.aws.amazon.com/de_de/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">Einrichten einer S3-Lebenszykluskonfiguration für einen Bucket</a>.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*Hinweis:** Protokolle werden täglich in Batches zusammengefasst, und die Aktivität des Vortages trifft in der Regel einige Stunden nach Mitternacht ein.Die Dauer der Verfügbarkeit basiert auf der lokalen Zeitzone des Pods Ihrer Site.Beispielsweise sind auf einer auf prod-useast-a gehosteten Site Protokolle basierend auf der Eastern Time verfügbar.

## Andere Artikel in diesem Abschnitt