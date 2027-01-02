---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87900db8d7336f4ee84a822d0438deedebf68092a645f20d7da6466b2a92ded9
title: CareProviderSearchConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-careprovidersearchconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-careprovidersearchconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a49e5ad6ce97ec92c43be205ab56ab847820a7927e11a81b8ba18bc97116b13
products:
  - Salesforce Platform
---

# CareProviderSearchConfig

Represents the information about the fields that appear in care provider search results.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CareProviderSearchConfig components have the suffix `.careProviderSearchConfig` and are stored in the `careProviderSearchConfigs` folder.

## Version

Introduced in API version 48.0.

## Fields

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this configuration is active (`true`) or not (`false`).

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t currently impact the behavior of the metadata type.

### mappedObject

- **Type:** ProviderSearchObjectMapping (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates mapped objects.

Possible values are;

- HealthCarePractitionerFacility
- HealthCareProvider

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the care provider.

### sourceField

- **Type:** string
- **Required:** No
- **Description:** API name of the field that is copied to the target object.

### targetField

- **Type:** string
- **Required:** No
- **Description:** API name of the field to copy the data to.

## Declarative Metadata Sample Definition

The following is an example of a CareProviderSearchConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CareProviderSearchConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <sourceField>Test1__c</sourceField>
    <targetField>Test1__c</targetField>
    <mappedObject>HealthcareProvider</mappedObject>
    <isProtected>false</isProtected>
    <isActive>true</isActive>
    <masterLabel>testlabel</masterLabel>
</CareProviderSearchConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>HealthcareProvider.Test1__c</members>
        <name>CustomField</name>
    </types>
    <types>
        <members>CareProviderSearchableField.Test1__c</members>
        <name>CustomField</name>
    </types>
    <types>
        <members>Test</members>
        <name>CareProviderSearchConfig</name>
    </types>
    <version>48.0</version>
</Package>
```

