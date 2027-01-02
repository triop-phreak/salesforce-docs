---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cc12cc702c9c70b9b3485699dd572660d5c83454673312f3f779e97a74131d7
title: Aktualisieren von Daten mithilfe gespeicherter Anmeldeinformationen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_fresh_data_saved_credentials.md
canonical_url: https://help.tableau.com/current/online/de-de/to_fresh_data_saved_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab316e5c2011283648f9d85632b2b33b5f8da07b8d6b64a870feed3ec48a118f
description: Refresh data using saved credentials embedded in the data connection.
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Daten mithilfe gespeicherter Anmeldeinformationen

Damit Daten für Salesforce, Google Analytics, Google BigQuery, OneDrive, Dropbox, Quickbooks Online, Anaplan, Oracle Eloqua und ServiceNow ITSM aktuell bleiben, müssen Sie die folgenden Aktionen ausführen:

1. Einbetten von Anmeldeinformationen in die Datenverbindung. Die entsprechenden Schritte werden in diesem Thema beschrieben.
2. Wenn Ihre Datenquelle oder Arbeitsmappe einen Extrakt enthält, können Sie den Extrakt einem Aktualisierungszeitplan hinzufügen. Eine Beschreibung der Schritte zum Planen einer Aktualisierung finden Sie unter [Planen von Aktualisierungen in Tableau Cloud](https://help.tableau.com/current/online/de-de/schedule_add.htm).
    
    Wenn Ihre Datenquelle oder Arbeitsmappe eine Direktverbindung (Live-Verbindung) zu den Daten enthält, sind die Daten immer auf dem neuesten Stand, und Sie müssen keine geplante Aufgabe für eine Aktualisierung erstellen.

## Einbetten von Anmeldeinformationen in die Datenverbindung

Mithilfe der folgenden Schritte können Sie Anmeldeinformationen für Ihre Verbindung einbetten.

1. Melden Sie sich bei Tableau Cloud an und gehen Sie zur Seite Datenquellen.
2. Wählen Sie die Datenquelle mit der Verbindung aus, die Sie aktualisieren möchten, und wählen Sie im Menü Aktionen die Option Verbindung bearbeiten aus.
3. Die Optionen im Dialogfeld "Verbindung bearbeiten" variieren je nach der von Ihnen ausgewählten Datenquelle. Prüfen Sie die Ihnen zur Verfügung stehenden Optionen, und wählen Sie diejenige aus, die zu Ihren Anforderungen passt.
    
    Wenn Sie die Option Benutzer zur Eingabe von <Connector-Name>-Anmeldeinformationen auffordern auswählen, müssen Sie Daten manuell aktualisieren. Dazu können Sie entweder die Benutzer auffordern, die Datenquellen erneut von Tableau Desktop aus zu veröffentlichen, oder Sie initiieren eine Aktualisierungsaufgabe auf Tableau Cloud.

## Connector-spezifische Anmeldeinformationen

### Verwenden von OAuth-Anmeldeinformationen

Sichere Datenverbindungen werden mithilfe von OAuth-Zugriffstoken für Datenverbindungen mit Google Analytics, Google BigQuery, Google Sheets, OneDrive, Dropbox, Salesforce und QuickBooks Online hergestellt. Sie erstellen Zugriffstoken durch das Anmelden bei den Daten von Tableau Cloud aus und genehmigen Tableau Cloud den Zugriff auf die Daten, solange die Anmeldeinformationen gültig sind (oder Sie den Zugriff manuell entziehen). Wenn Sie ein neues Konto hinzufügen, wird die Anmeldeseite angezeigt. Wenn Sie sich anmelden, erstellen Sie ein neues Zugriffstoken für die von Ihnen übermittelten Anmeldeinformationen.

Hinweis: Dropbox verwendet OAuth-Anmeldeinformationen. Die Dropbox-Authentifizierung mithilfe eines Google-Kontos wird jedoch momentan von Tableau nicht unterstützt.

Sie können gemeinsam genutzte Anmeldeinformationen einbetten, wenn Sie ein dediziertes Datenbankkonto für eine Benutzergruppe verwenden möchten. Alternativ können Sie die Anmeldeinformationen eines einzelnen Benutzers einbetten. Das Konto, das Sie zum Erstellen des Zugriffstokens verwenden, muss eine Zugriffsstufe erlauben, um eine Aktualisierungsaufgabe auszuführen.

### Verwenden anderer Anmeldeinformationen

Anaplan, Oracle Eloqua und ServiceNow ITSM unterstützen jeweils die Verwendung gespeicherter Anmeldeinformationen (z. B. Benutzername und Kennwort) zum Herstellen einer Verbindung mit den Daten.

### Verwenden von Salesforce-Sicherheitstoken

Wenn Sie Standard-Salesforce-Anmeldeinformationen einbetten, fordert Salesforce in bestimmten Fällen ein Sicherheitstoken an, damit Sie auf eine Datenquelle zugreifen können. Dies ist beispielsweise der Fall, wenn Sie die Salesforce-Verbindung über eine IP-Adresse herstellen möchten, die nicht in der Liste der vertrauenswürdigen IP-Adressen des Unternehmens aufgeführt ist. Dieses Sicherheitstoken muss an das in der Datenverbindung verwendete Kennwort angehängt werden.

Das Sicherheitstoken kann ablaufen. Wenn Tableau aufgrund eines abgelaufenen Tokens eine Salesforce-Verbindung nicht aktualisieren kann, erhalten folgende Benutzer von Tableau eine Warnmeldung:

- Autoren der relevanten Arbeitsmappen und Datenquellen
- die Autoren von Arbeitsmappen, die eine Verbindung zu den relevanten Datenquellen herstellen
- Site-Administratoren

Sie können ein abgelaufenes Sicherheitstoken erneuern, indem Sie die Datenverbindung auf dem Server bearbeiten.

Weitere Informationen zur Salesforce-Authentifizierung und zu Sicherheitstoken finden Sie unter [Sicherheit und die API](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_concepts_security.htm) im Salesforce.com _SOAP API-Entwicklerhandbuch_.