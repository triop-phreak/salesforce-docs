---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f272ccf1df4798b172010906df8fa76edbdb1daeeefafe45bbb52a4c3349142c
title: IndividualRecordTypeMapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-api-mdt-individual-record-type-mapper.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-api-mdt-individual-record-type-mapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9217dcc54c7f925c561aeb73e7c9cac82bfb8f413dc194d84268bebafa202b3f
products:
  - Health
---

# IndividualRecordTypeMapper

Maps a new custom individual record type to the record type you use for representing individuals, such as patients, members, or practitioners.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`

## Fields

### AccountRecordTypeNamespace__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace for Account record type being mapped.

### AccountRecordType__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The name of your new custom Individual record type being mapped to the standard Individual record type.

**note:** This field is for Salesforce internal-use only. By default, this field doesn’t appear on any page layout.

### ContactRecordTypeNamespace__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace for Contact record type being mapped.

### ContactRecordType__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Contact record type being mapped to the record type you use for representing individuals.

### DetailPage__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Salesforce internal-use only.

### IndividualType__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Type of Individual being mapped.

### LeadRecordTypeNamespace__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Lead namespace for your custom record type’s org.

### LeadRecordType__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Lead Record Type to be used when converting Lead records. Leave this field blank to use any record type. All available record types are converted to an Individual record type unless there is another mapping specified.

