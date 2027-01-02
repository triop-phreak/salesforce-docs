---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eceb4bee08809dd1b9ae2a8c956eef6bd211d5fcf32903914a89660c60f91be5
title: Consent Action DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-consent-action-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-consent-action-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93231f850369d47cb1e706cef77ee18e339fb04e721c2ce741c5b07564768b42
products:
  - Data 360
---
# Consent Action DMO

The Consent Action DMO represents what a user consents to regarding their data, such as data collection or web activity tracking.

## Object API Name

`ssot__ConsentAction__dlm`

## Category

Other

## Primary Subject Area

Privacy

## Primary Key

Consent Action ID (`ssot__Id__c`)

## Relationships

| Object              | Field          | Cardinality      | Related Object | Related Field     |
| ------------------- | -------------- | ---------------- | -------------- | ----------------- |
| Privacy Consent Log | Consent Action | Many To One: N:1 | Consent Action | Consent Action ID |

## All Fields

| Field Name            | Field API Name                    | Description                                                                                                                                                           | Data Type |
| --------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Consent Action ID     | `ssot__Id__c`                     | A unique ID used as primary key for the Consent Action DMO.                                                                                                           | text      |
| Data Source           | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object    | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| External Record ID    | `ssot__ExternalRecordId__c`       | A reference ID to an external data source system.                                                                                                                     | text      |
| External Source ID    | `ssot__ExternalSourceId__c`       | A reference ID to system that External Record Id was assigned.                                                                                                        | text      |
| Internal Organization | `ssot__InternalOrganizationId__c` | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Name                  | `ssot__Name__c`                   | The consent action name.                                                                                                                                              | text      |
