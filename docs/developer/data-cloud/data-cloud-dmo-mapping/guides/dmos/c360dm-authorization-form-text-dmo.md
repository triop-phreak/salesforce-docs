---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12839edba9b505f254257fa8d2870f16eb647d043c6517e028b0df3c30496759
title: Authorization Form Text DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-authorization-form-text-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-authorization-form-text-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8930597ab6e84916417464d99ffeb8e8c87e3251688c4d2685e06c2156497591
products:
  - Data 360
---
# Authorization Form Text DMO

The Authorization Form Text DMO represents an authorization form's text and language settings.

## Object API Name

`ssot__AuthorizationFormText__dlm`

## Category

Other

## Primary Subject Area

Privacy

## Primary Key

Authorization Form Text ID (`ssot__Id__c`)

## Relationships

| Object                     | Field                      | Cardinality | Related Object          | Related Field           |
| -------------------------- | -------------------------- | ----------- | ----------------------- | ----------------------- |
| Authorization Form Consent | Authorization Form Text ID |             | Authorization Form Text | Authorization Form Text |
| Authorization Form Text    | Authorization Form         |             | Authorization Form      | Authorization Form      |

## All Fields

| Field Name              | Field API Name                    | Description                                                                                                                                                                    | Data Type |
| ----------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| Authorization Form      | `ssot__AuthorizationFormId__c`    | A reference ID to set of terms and conditions (such as privacy policy, contract, and consent form), including version numbers and associated references to external documents. | text      |
| Authorization Form Text | `ssot__Id__c`                     | A unique ID used as primary key for the Authorization Form Text DMO.                                                                                                           | text      |
| Data Source             | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                               | text      |
| Data Source Object      | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object.          | text      |
| External Record ID      | `ssot__ExternalRecordId__c`       | A reference ID for an external data source system.                                                                                                                             | text      |
| External Source ID      | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                                    | text      |
| Internal Organization   | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the data record.                                                                                  | text      |
| Locale                  | `ssot__LocaleId__c`               | A reference ID to range of longitudes where common standard time is used.                                                                                                      | text      |
| Version Number          | `ssot__VersionNumber__c`          | An edition or variant of the authorization form text.                                                                                                                          | text      |
