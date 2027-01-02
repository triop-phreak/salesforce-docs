---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 067e1fa11ef0e0a8bbacfabab8781acb03c60e2b2a15dda9aa48832ee0c539e6
title: Data Use Legal Basis DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/dmos/c360dm-data-use-legal-basis-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-data-use-legal-basis-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5957f722a5e0bdb5b4539896b3ab3f6c777caf92eb42d48ef9d7245f10544217
products:
  - Data 360
---
# Data Use Legal Basis DMO

The Data Use Legal Basis DMO represents the legal reason for contacting a customer, such as billing or a contract.

## Object API Name

`ssot__DataUseLegalBasis__dlm`

## Category

Other

## Primary Subject Area

Privacy

## Primary Key

Data Use Legal Basis ID (`ssot__Id__c`)

## Relationships

There are no relationships related to this DMO.

## All Fields

| Field Name                | Field API Name                    | Description                                                                                                                                                           | Data Type |
| ------------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Data Source               | `ssot__DataSourceId__c`           | A reference ID for the logical name for a system that is the source of records identified by external record ID.                                                      | text      |
| Data Source Object        | `ssot__DataSourceObjectId__c`     | A reference ID for the logical name of the object where this record came from, whether that is a name of a cloud storage file or another connector’s external object. | text      |
| Data Use Legal Basis ID   | `ssot__Id__c`                     | A unique ID used as primary key for the Data Use Legal Basis DMO.                                                                                                     | text      |
| Data Use Legal Basis Name | `ssot__Name__c`                   | The name of data uses legal basis.                                                                                                                                    | text      |
| Description               | `ssot__Description__c`            | The description of data uses legal basis.                                                                                                                             | text      |
| External Record ID        | `ssot__ExternalRecordId__c`       | A reference ID to an external data source system.                                                                                                                     | text      |
| External Source ID        | `ssot__ExternalSourceId__c`       | A reference ID for the system in which the external record ID was assigned.                                                                                           | text      |
| Internal Organization     | `ssot__InternalOrganizationId__c` | A reference ID to the business unit or other internal organization that owns the business account.                                                                    | text      |
| Source                    | `ssot__Source__c`                 | The source of the data consent request.                                                                                                                               | text      |
