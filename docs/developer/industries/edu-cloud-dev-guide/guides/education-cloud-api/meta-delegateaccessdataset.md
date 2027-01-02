---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b83b4873c3a042f1dc1fe24aad3ebe2af0c300a23da3b85e4083091832f3da6b
title: DelegateAccessDataSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/meta-delegateaccessdataset.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/meta-delegateaccessdataset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb0b2cb451309e700f61480df6dff050b5ea323f216b18f81720d8bd1a4f2595
products:
  - Education
---

# DelegateAccessDataSet

Represents a delegated access data set configuration.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

DelegateAccessDataSet components have the suffix `.delegateAccessDataSet` and are stored in the `delegateAccessDataSets` folder.

## Version

DelegateAccessDataSet components are available in API version 68.0 and later.

## Fields

`description`

-   **Type**: string
-   **Description**: Required. The detailed explanation of the feature and objects involved.

`isActive`

-   **Type**: boolean
-   **Description**: Indicates whether the delegate access data set is active (`true`) or not (`false`).
-   **Default value**: `false`

`label`

-   **Type**: string
-   **Description**: Required. The name for the delegate access data set.

`usageType`

-   **Type**: DelegateAccessDataSetUsageType ([enumeration of type string](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_objects_intro.htm))
-   **Description**: Specifies the feature in which the delegate access data set is used.
-   **Possible values**:

    -   `EducationCloud`

## Declarative Metadata Sample Definition

The following is an example of a DelegateAccessDataSet component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<DelegateAccessDataSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>Advisor Access Data Set</label>
    <description>Data set that defines the records shared with advisors through delegated access.</description>
    <isActive>true</isActive>
    <usageType>EducationCloud</usageType>
</DelegateAccessDataSet>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DelegateAccessDataSet</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

