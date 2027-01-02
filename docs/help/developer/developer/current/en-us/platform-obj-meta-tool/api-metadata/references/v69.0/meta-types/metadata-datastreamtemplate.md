---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77a7d1c1ad7d0f6d85fed09d419a50f0584571f9c7b4762e04fc9843b08aedd9
title: DataStreamTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-datastreamtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-datastreamtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a964015de5dcad80c7224bd5b891991cd0cee01d911576059ecbe1a36776ed0c
products:
  - Salesforce Platform
---

# DataStreamTemplate

Represents the data stream that a user adds to a data kit.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`DataStreamTemplate` components have the suffix `.dataStreamTemplate` and are stored in the `dataStreamTemplates` folder.

## Version

Introduced in API version 53.0.

## Special Access Rules

You need the Salesforce Customize Application permission to access this metadata type.

## Fields

### dataConnectionSourceParameters

- **Type:** [DataConnectionParamTmpl[]](#dataconnectionparamtmpl-type)
- **Required:** No

### dataSourceBundleDefinition

- **Type:** string
- **Required:** Yes
- **Description:** Required. Reference to the bundle to which this template belongs.

### dataSourceObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. Reference to the Data Source Objects (DSOs). A DSO represents the object from where the data was sourced.

### filterCriteria

- **Type:** string
- **Required:** No

### fullRefreshIntervalDays

- **Type:** FullRefreshIntervalDays (enumeration of type string)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** The interval when Data 360 performs a full refresh of the data stream. Possible values are:

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name assigned to the data stream template.

### objectCategory

- **Type:** string
- **Required:** Yes
- **Description:** Required. Category of the Data Model Object (DMO).

### refreshDayOfMonth

- **Type:** int
- **Required:** No

### refreshDayOfWeek

- **Type:** int
- **Required:** No

### refreshFrequency

- **Type:** DataImportRefreshFrequency (enumeration of type string)
- **Required:** No
- **Description:** The frequency with which the datastream must be refreshed. Possible values available in API version 64.0 and later are:

- EVERY_12_HOURS
- EVERY_4_HOURS
- **Possible values:**
  - **Batch**
  - **NONE**
  - **MINUTES_15**
  - **MINUTES_30**
  - **MINUTES_5**
  - **HOURLY**
  - **DAILY**
  - **WEEKLY**
  - **MONTHLY**
  - **NOT_APPLICABLE**
  - **STREAMING**

### refreshHours

- **Type:** string
- **Required:** No
- **Description:** The duration after which the datastream must be refreshed.

### refreshMode

- **Type:** DataImportRefreshMode (enumeration of type string)
- **Required:** No
- **Description:** The mode of refresh.
- **Possible values:**
  - **FULL_REFRESH**
  - **UPSERT**
  - **INCREMENTAL**
  - **REPLACE**
  - **NEAR_REAL_TIME_INCREMENTAL**
  - **NOT_APPLICABLE**
  - **PARTIAL_UPDATE**
  - **STREAMING**

### refreshStartDate

- **Type:** date
- **Required:** No

### sourceObjectName

- **Type:** string
- **Required:** No

### streamingAppDataConnectorType

- **Type:** StreamingAppDataConnectorType (enumeration of type string)
- **Required:** No

### streamType

- **Type:** StreamType (enumeration of type string)
- **Required:** No

### templateVersion

- **Type:** int
- **Required:** No

## DataConnectionParamTmpl Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### paramName

- **Type:** string
- **Required:** Yes

#### value

- **Type:** string
- **Required:** Yes

## Declarative Metadata Sample Definition

The following is an example of a DataStreamTemplate component.

```
<DataStreamTemplate xmlns="http://soap.sforce.com/2006/04/metadata">
    <dataSourceBundleDefinition>b2</dataSourceBundleDefinition>
    <dataSourceObject>sd3ds</dataSourceObject>
    <masterLabel>b2</masterLabel>
    <objectCategory>Profile</objectCategory>
</DataStreamTemplate>
```

The following is an example `package.xml` that references the previous definition.

```
 <types>
        <members>ssd3s</members>
        <name>DataStreamTemplate</name>
    </types>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

