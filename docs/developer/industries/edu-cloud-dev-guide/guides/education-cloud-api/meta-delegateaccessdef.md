---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16ee18ede10d574b2ff2ba75114c0c60b2405aa41d71fb823d7e0653a99dfcec
title: DelegateAccessDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/meta-delegateaccessdef.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/meta-delegateaccessdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97e6f3de3e43dcbf8409291de1221491f887896c2ec3ef17688a0ccacf5a2748
products:
  - Education
---

# DelegateAccessDef

Represents a delegated access definition configuration.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

DelegateAccessDef components have the suffix `.delegateAccessDef` and are stored in the `delegateAccessDefs` folder.

## Version

DelegateAccessDef components are available in API version 68.0 and later.

## Fields

`delegateAccessDataSet`

-   **Type**: string
-   **Description**: Required. The delegate access data set that's associated with the delegated access.

`description`

-   **Type**: string
-   **Description**: The detailed explanation of the data set's function and the information being tracked.

`label`

-   **Type**: string
-   **Description**: Required. The name for the delegate access definition.

`permissionSet`

-   **Type**: string
-   **Description**: The permission set that's associated with the delegated access.

`shouldShowOnPortal`

-   **Type**: boolean
-   **Description**: Determines whether the data set is shown on the learner portal (`true`) or not (`false`).
-   **Default value**: `false`

`status`

-   **Type**: DelegateAccessDefStatus ([enumeration of type string](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objects_intro.htm))
-   **Description**: The status of the delegated access specification.
-   **Possible values**:

    -   `Active`
    -   `Archived`
    -   `Draft`
-   **Default value**: `Draft`

## Declarative Metadata Sample Definition

The following is an example of a DelegateAccessDef component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<DelegateAccessDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Advisor Access Definition</label>
    <description>Grants advisors access to their assigned students' records.</description>
    <delegateAccessDataSet>Advisor_Access_Data_Set</delegateAccessDataSet>
    <permissionSet>Advisor_Access</permissionSet>
    <shouldShowOnPortal>false</shouldShowOnPortal>
    <status>Active</status>
</DelegateAccessDef>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DelegateAccessDef</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

