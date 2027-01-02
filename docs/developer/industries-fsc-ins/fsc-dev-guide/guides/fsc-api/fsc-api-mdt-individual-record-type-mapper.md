---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 381f714a783be5e6c8d32124ea399925d729ce44db6296c22340098a62b154cc
title: IndividualRecordTypeMapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/fsc-api-mdt-individual-record-type-mapper.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-api-mdt-individual-record-type-mapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5238037c7e9439c5a183978e40ccd5d13fdba78977c979c67c309067ff0461b
products:
  - Financial Services
---

# IndividualRecordTypeMapper

Maps a new custom Individual record type to the standard Individual record type from Financial Services Cloud.

**note:** New custom fields can’t be added to managed custom metadata types.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`

## Fields

### AccountRecordTypeNamespace__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace for Account record type being mapped.

### AccountRecordType__c

-   **Description**: The name of your new custom Individual record type being mapped to the Financial Services Cloud Individual record type.

**note:** This field is for Salesforce internal-use only. By default, this field doesn’t appear on any page layout.

### ContactRecordTypeNamespace__c

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace for Contact record type being mapped.

### ContactRecordType__c

-   **Description**: Contact record type being mapped to the Financial Services Cloud Individual record type.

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

