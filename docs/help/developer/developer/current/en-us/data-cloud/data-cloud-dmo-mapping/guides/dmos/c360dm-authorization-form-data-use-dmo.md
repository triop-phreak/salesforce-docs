---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ac5ef5d0ef83b10b8e5d7823e40139a09a754c7d2576d427cf5ec52f86f1922
title: Authorization Form Data Use DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-authorization-form-data-use-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-authorization-form-data-use-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f5f70dce708784096430f40cb35bf339efb0a0169bd1c0395572b545375fc27
products:
  - Data 360
---
# Authorization Form Data Use DMO

The Authorization Form Data Use DMO represents the data uses consented to in an authorization form.

## Object API Name

`ssot__AuthorizationFormDataUse__dlm`

## Category

Other

## Primary Subject Area

Privacy

## Primary Key

Authorization Form Data Use ID (`ssot__Id__c`)

## Relationships

| Object                      | Field                 | Cardinality      | Related Object     | Related Field         |
| --------------------------- | --------------------- | ---------------- | ------------------ | --------------------- |
| Authorization Form Data Use | Data Use Purpose ID   | Many To One: N:1 | Data Use Purpose   | Data Use Purpose ID   |
| Authorization Form Data Use | Authorization Form ID | Many To One: N:1 | Authorization Form | Authorization Form ID |

## All Fields

| Field Name                     | Field API Name                    | Description                                                                                                                                                                                    | Data Type |
| ------------------------------ | --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Authorization Form Data Use ID | `ssot__Id__c`                     | A unique ID used as the primary key for the Authorization Form Data Use DMO.                                                                                                                   | text      |
| Authorization Form ID          | `ssot__AuthorizationFormId__c`    | A reference ID to a set of terms and conditions, such as privacy policy, contract, and consent form. This field name includes version numbers and associated references to external documents. | text      |
| Data Source                    | `ssot__DataSourceId__c`           | A reference ID for a system’s logical name that is the source of records identified by an external record ID.                                                                                  | text      |
| Data Source Object             | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record originated. For example, the name of a cloud storage file or another connector’s external object.                          | text      |
| Data Use Purpose ID            | `ssot__DataUsePurposeId__c`       | A reference ID for the reason for contacting a prospect or customer, for example, billing, marketing, or surveys.                                                                              | text      |
| External Record Id             | `ssot__ExternalRecordId__c`       | A reference ID for an external data source system.                                                                                                                                             | text      |
| External Source Id             | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                                                    | text      |
| Internal Organization          | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the data record.                                                                                                  | text      |
