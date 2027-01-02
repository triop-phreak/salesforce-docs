---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 116823c1e489c4a3515ba15debcff2f731ff572c7cc3deced99b57e2a2b33b71
title: GroupRecordTypeMapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-mdt-group-record-type-mapper.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-mdt-group-record-type-mapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2167f64239109177bd2eda562664f11214c0a0af94cdf5724cd16436e943eb53
products:
  - Financial Services
---

# GroupRecordTypeMapper

Maps a new custom Group record type to the standard Group record type from Financial Services Cloud.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`

## Fields

### AccountRecordType__c

-   **Description**: The name of your new custom Group record type being mapped to the Financial Services Cloud Group record type.

**note:** This field is for Salesforce internal-use only. By default, this field doesn’t appear on any page layout.

### AccountRecordTypeNamespace__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace for Account record type being mapped.

