---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7269567ec01a996c7a807aa6fce2ecfd1242aca81338ee41fb7c5044ca7b136f
title: AcctMgrTargetSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-acctmgrtargetsettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-acctmgrtargetsettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc740794a4b81e3bd0ec397fe67e43b4a92dbef49d6860734be82fc2c3c36da7
products:
  - Manufacturing
---

# AcctMgrTargetSettings

Represents the settings of account manager targets. These settings define the distribution frequency, the hierarchy of team members for assignments, and the default price book of account manager targets. This type also displays the record usage details by account manager targets in your Salesforce org. This type extends the Metadata metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

AcctMgrTargetSettings components have the suffix `acctMgrTargetSetting` and are stored in the `acctMgrTargetSettings` folder.

## Version

AcctMgrTargetSettings components are available in API version 49.0 and later.

## Special Access Rules

To use this metadata type, your Salesforce org must have the Manufacturing Cloud license.

## Fields

### acctMgrPeriodicTargetDstrCnt

-   **Field Type**: int
-   **Description**: The number of existing records in the `AcctMgrTargetDstr` object.

### periodType

-   **Field Type**: PeriodTypes ([enumeration](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objects_intro.htm#meta_objects_intro/enumeration_title) of type string)
-   **Description**: Required. Indicates the type of period to use for an account manager target’s distribution. The
-   **Possible values**:

    -   `Month`
    -   `Quarter`
    -   `Year`

### pricebookId

-   **Field Type**: string
-   **Description**: The ID of the default price book selected for an account manager target distribution by product.

### teamMemberHierarchyType

-   **Field Type**: TeamMemberHierarchyType ([enumeration](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objects_intro.htm#meta_objects_intro/enumeration_title) of type string)
-   **Description**: Required. The hierarchy type of team members for account manager target assignments. The
-   **Possible values**:

    -   `ManagerHierarchy`
    -   `ForecastsHierarchy`

## Declarative Metadata Sample Definition

The following is an example of a AcctMgrTargetSettings component.


```xml

<?xml version="1.0" encoding="UTF-8"?>
<AcctMgrTargetSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <periodType>Month</periodType>
   <teamMemberHierarchyType>ManagerHierarchy</teamMemberHierarchyType>   
</AcctMgrTargetSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml

<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>AcctMgrTargetSettings</name>
    </types>
<version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

