---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f109f66e997f7720452b47b352c68df206e3507ce43a6c20dab0d65a5b3aa05d
title: Google Analytics 4
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99f2cbef7e4111847ea3af0e9d34b2e82f0a331ad7a6be4b248df28041bc82bb
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Google Analytics 4

**Hinweis:** Tableau hält sich an die [Nutzerdatenrichtlinie für API-Dienste von Google](https://developers.google.com/terms/api-services-user-data-policy) und die eingeschränkten Nutzungsanforderungen bei der Verwendung oder Übertragung von Informationen von Google APIs an andere Apps.

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und Google Analytics 4-Daten und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- E-Mail-Adresse und Kennwort für Google Analytics

## Empfehlung

### Einrichtung eines benutzerdefinierten OAuth-Clients zur Verwendung der IT-Richtlinien Ihres Unternehmens

Mit einem benutzerdefinierten OAuth-Client können Sie Ihre OAuth-Konfiguration vollständig nach Ihren eigenen IT-Richtlinien steuern. Außerdem bietet die Verwendung eines eigenen OAuth-Clients einen weiteren Vorteil: Sie sind dann nicht mehr an die Tableau-Versionszyklen und den OAuth-Client-Rotationsplan von Tableau gebunden. Informationen zum Konfigurieren Ihres eigenen OAuth-Clients finden Sie unter [Konfigurieren von benutzerdefiniertem OAuth für eine Site](https://help.tableau.com/current/server/de-de/config_oauth_google.htm#custom).

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter **Verbinden** aus der Liste der **zusätzlichen Connectoren** die Option **Google Analytics 4** aus.
2. Wählen Sie **Installieren und Tableau neu starten** aus, um den Connector zu installieren.
3. Nach dem Neustart von Tableau wählen Sie unter **Verbinden** aus der Liste der installierten Connectoren **Google Analytics 4** aus.
4. Melden Sie sich mit Ihrer E-Mail-Adresse von Google und dem entsprechenden Kennwort an.
5. Aktivieren Sie das Berechtigungskästchen, damit Tableau Ihre Google Analytics-Daten sehen und herunterladen kann.
6. Befolgen Sie die Schritte im Google Analytics 4-Dialogfenster, um die Verbindung herzustellen.

1. Wählen Sie ein **Konto** und eine **Eigenschaft** aus.
2. Wählen Sie als **Datumsbereich** einen Standarddatumsbereich oder bestimmte Daten aus.

Der Datumsbereich kann ein festes Start- und Enddatum, relativ zu einem festen Startdatum oder relativ zum Aktualisierungsdatum (d. h. dem aktuellen Datum, an dem die Verbindung erstellt oder aktualisiert wird) sein.

4. Fügen Sie Dimensionen und Metriken (Kennzahlen) hinzu.
    
    **Hinweis:** Manche Dimensionen und Kennzahlen können nicht gemeinsam verwendet werden. Weitere Informationen finden Sie im [Referenzhandbuch zu Dimensionen und Metriken](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/) auf der Google-Entwicklerwebsite.
5. Überprüfen Sie Ihre Verbindungsattribute und wählen Sie **Verbinden** aus.

1. (Optional) Wählen Sie oben auf der Seite **Datenquelle** den Standard-Datenquellennamen aus und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein.
    
    Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
2. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten. Nachdem Sie die Blattregisterkarte ausgewählt haben, importiert Tableau die Daten durch Erstellen eines Extrakts.

**Hinweis:**Beachten Sie, dass Tableau Desktop nur Extrakte für Google Analytics 4 unterstützt. Sie können die Daten aktualisieren, indem Sie den Extrakt neu laden. Weitere Informationen finden Sie unter [Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm).

## Fehlerbehebung bei Google Analytics 4

### Berichtstypen

Der Google Analytics 4-Connector basiert auf den grundlegenden Kernberichtsfunktionen der Google Analytics Data API. Kohorten-, Pivot-, Echtzeit- und Trichterberichte werden derzeit nicht unterstützt.

## Quoten

Die Nutzung des Google Analytics 4-Connectors unterliegt den Google Analytics Data API-Kontingenten in der Kernkontingentkategorie. Weitere Details finden Sie in der [Anleitung zur Google Analytics-Daten-API](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/public/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/public/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

[5 Tipps zur optimierten Nutzung von Google Analytics](https://www.tableau.com/de-de/learn/whitepapers/5-tips-get-more-google-analytics) – Lesen Sie das Tableau-Whitepaper (Registrierung oder Anmeldung erforderlich).