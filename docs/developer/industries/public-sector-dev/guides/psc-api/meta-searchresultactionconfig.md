---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81c4bd01b237eba837dda5fa53bcb5d030637708384663c0f844029217bda3e2
title: SearchResultActionConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/meta-searchresultactionconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/meta-searchresultactionconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 897e8cd64c2fefa8178ca3c5853860557134de114d7bb0876a6f18bbe4163b35
products:
  - Public Sector
---

# SearchResultActionConfig

Represents a collection of fields to set up the actions that a user can perform on results returned by criteria-based search.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

SearchResultActionConfig components have the suffix `.SearchResultActionConfigSettings` and are stored in the `SearchResultActionConfigSettings` folder.

## Version

SearchResultActionConfig components are available in API version 59.0 and later.

## Special Access Rules

This type is available if Criteria-Based Search and Filter is enabled in your org.

## Fields

### actionReference

-   **Field Type**: string
-   **Description**: Required.

    The action that a user can launch for a search result. Specify the ID of an instance that corresponds to your action type.


### actionScope

-   **Field Type**: SearchResultActionScope (enumeration of type string)
-   **Description**: Required.

    Specifies the scope of the action that the user can launch. For example, select Global to apply the action to all record types in the search result.

    Values are:

    -   `Global`

### actionType

-   **Field Type**: SearchResultActionType (enumeration of type string)
-   **Description**: Required.

    Specifies the type of action that a user can launch.

    Values are:

    -   `FlowDefinition`
    -   `LightningWebComponent`

### description

-   **Field Type**: string
-   **Description**: The description of the search result action configuration.

### masterLabel

-   **Field Type**: string
-   **Description**: Required.

    The name of the action that's displayed in the search page.


## Declarative Metadata Sample Definition

The following is an example of a SearchResultActionConfig component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<SearchResultActionConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionReference>setup_service_experience__Create_Case</actionReference>
    <actionScope>Global</actionScope>
    <actionType>FlowDefinition</actionType>
    <description>Screen flow to create a case.</description>
    <masterLabel>Create a Case</masterLabel>
</SearchResultActionConfig>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>SearchResultActionConfig</name>
    </types>
    <version>59.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

