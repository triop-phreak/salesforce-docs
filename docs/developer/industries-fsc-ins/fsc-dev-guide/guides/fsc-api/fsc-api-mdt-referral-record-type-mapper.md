---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7aa02ef6c10ce2222ac1e3f64b909d7d3e3eb0d0ce6fa952dbf451e19d608efe
title: ReferralRecordTypeMapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-mdt-referral-record-type-mapper.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-mdt-referral-record-type-mapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9c7d0cd127c0d9b9a0a16c618867378b62b37694c7817158d64f876401733cb
products:
  - Financial Services
---

# ReferralRecordTypeMapper

Maps a new custom record type on the Lead object, used to represent a new type of referral, to the standard Referral record type from Financial Services Cloud.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`

## Fields

### LeadRecordType__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of your new custom record type on the Lead object being mapped to the Financial Services Cloud Referral record type.

**note:** This field is for Salesforce internal-use only. By default, this field doesn’t appear on any page layout.

### LeadRecordTypeNamespace__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace for Lead record type being mapped.

