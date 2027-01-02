---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a84ed07b296a96672dfb992fb77b7062bd2f4270641743d97e44ea1cd080ff3
title: Data Use Purpose Consent Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-data-use-purpose-consent-action-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-data-use-purpose-consent-action-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f216b1453b73aba2b189587f5e5baf9ed57bd94bc3fcba02c025f6b2954e2b7b
products:
  - Data 360
---
# Data Use Purpose Consent Action DMO

The Data Use Purpose Consent Action DMO represents an individual's consent preferences for consent actions.

## Object API Name

`ssot__DataUsePurposeConsentAction__dlm`

## Category

Privacy

## Primary Subject Area

Privacy

## Primary Key

Data Use Purpose Consent Action ID (`ssot__Id__c`)

## Relationships

| Object                          | Field               | Cardinality      | Related Object   | Related Field       |
| ------------------------------- | ------------------- | ---------------- | ---------------- | ------------------- |
| Data Use Purpose Consent Action | Data Use Purpose ID | Many To One: N:1 | Data Use Purpose | Data Use Purpose ID |

## All Fields

| Field Name                   | Field API Name                    | Description                                                                                                                                                                                        | Data Type |
| ---------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Consent Action               | `ssot__ConsentActionId__c`        | A reference ID to user permission regarding how their personal data is shared, for example data collection (of events), tracking (of web and email activity), and sharing data with third parties. | text      |
| Data Source                  | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                                                   | text      |
| Data Source Object           | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object.                              | text      |
| Data Use Purpose Category ID | `ssot__Id__c`                     | A unique ID used as primary key for the Data Use Purpose Consent Action DMO.                                                                                                                       | text      |
| Data Use Purpose ID          | `ssot__DataUsePurposeId__c`       | A reference ID to reason for contacting a prospect or customer, for example billing, marketing, or surveys.                                                                                        | text      |
| External Record ID           | `ssot__ExternalRecordId__c`       | A reference ID to an external data source system.                                                                                                                                                  | text      |
| External Source ID           | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                                                        | text      |
| Internal Organization        | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the business account.                                                                                                 | text      |
