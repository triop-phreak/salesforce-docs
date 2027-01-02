---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af2b0a34988d34b6e8b95d7299860e84c92fdf5778959e53e6be27c8376a660a
title: Consent Status DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-consent-status-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-consent-status-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2efe527e973ac465497491ab0079770eed7d05e7ccfea2ae720de2ca3267973a
products:
  - Data 360
---
# Consent Status DMO

The Consent Status DMO represents the status of consent, such as opted in or opted out of data collection.

## Object API Name

`ssot__ConsentStatus__dlm`

## Category

Other

## Primary Subject Area

Privacy

## Primary Key

Consent Status ID (`ssot__Id__c`)

## Relationships

| Object                             | Field          | Cardinality      | Related Object | Related Field     |
| ---------------------------------- | -------------- | ---------------- | -------------- | ----------------- |
| Authorization Form Consent         | Consent Status | Many To One: N:1 | Consent Status | Consent Status ID |
| Communication Subscription Consent | Consent Status | Many To One: N:1 | Consent Status | Consent Status ID |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Consent Status ID     | `ssot__Id__c`                     | A unique ID used as primary key for the Consent Status DMO.                                                                                                           | text      |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID    | `ssot__ExternalRecordId__c`       | A reference ID for an external data source system.                                                                                                                    | text      |
| External Source ID    | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the business account.                                                                    | text      |
| Name                  | `ssot__Name__c`                   | The consent status name.                                                                                                                                              | text      |
