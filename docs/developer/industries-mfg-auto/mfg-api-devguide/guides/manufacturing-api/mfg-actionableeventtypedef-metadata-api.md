---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cd1c0cf77d76e1638dd08ad34ca644cb2522a14a058c772eabd419aa1ef6a01
title: ActionableEventTypeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-actionableeventtypedef-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-actionableeventtypedef-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1be9997879f487ee6bebd8704c93001732691c3e5394dc054a6aecb549b96e25
products:
  - Manufacturing
---

# ActionableEventTypeDef

Represents the definition of an actionable event type so that the records can be migrated from one org to another.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ActionableEventTypeDef components have the suffix `.ActionableEventTypeDef` and are stored in the `ActionableEventTypeDef` folder.

## Version

ActionableEventTypeDef components are available in API version 64.0 and later.

## Fields

### apiName

-   **Field Type**: string
-   **Description**: Required. The API name of an actionable event type definiton.

### eventSubtypes

-   **Field Type**: [EventSubtype[]](#eventsubtype)
-   **Description**: The subtype of an actionable event.

### label

-   **Field Type**: string
-   **Description**: Required. Label of the actionable event type definition.

## EventSubtype

Represents the subtype of an external or internal event that's processed by the Actionable Event Orchestration framework to trigger different types of actions.

### apiName

-   **Field Type**: string
-   **Description**: Required. The API name of an actionable event subtype.

### label

-   **Field Type**: string
-   **Description**: Required. Label of the event subtype that represents a specific kind of external or internal actionable event.

## Declarative Metadata Sample Definition

The following is an example of an ActionableEventTypeDef component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<ActionableEventTypeDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiName>Create_Registration_Records</apiName>
    <eventSubtypes>
        <apiName>Create_Registration_Records_SubType</apiName>
        <label>reate Registration Records Subtype</label>
    </eventSubtypes>
    <label>Create Registration Records</label>
</ActionableEventTypeDef>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ActionableEventTypeDef</name>
    </types>
<version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

