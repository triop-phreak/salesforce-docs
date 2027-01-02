---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8484105dde44311b887974db89d9d925e01022b070bb54cc37a9dd23d73e3aa5
title: GroupRecordTypeMapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-api-mdt-group-record-type-mapper.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-api-mdt-group-record-type-mapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afc3b2273f03e02e0b143c1b1fbe35373b2ffae4027da92dfa11f6829c8e2e56
products:
  - Health
---

# GroupRecordTypeMapper

Maps a new custom Group record type to the standard Group record type.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`

## Fields

### AccountRecordType__c

-   **Description**: The name of your new custom Group record type being mapped to the Health Cloud Group record type.

**note:** This field is for Salesforce internal-use only. By default, this field doesn’t appear on any page layout.

### AccountRecordTypeNamespace__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace for Account record type being mapped.

