---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5f6cc3e1ce9444d4701d295e1f9a36f1ba7bd8841a9c200c87687aa3f64b22f
title: ActivationPlatform
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-activationplatform.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-activationplatform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 798677850422754378b3e00a6c12d010a9e61a7fbad7746cfcaafe71ac77acb4
products:
  - Salesforce Platform
---

# ActivationPlatform

Represents the ActivationPlatform configuration, such as platform name, delivery schedule, output format, and destination folder.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ActivationPlatform components have the suffix `.activationPlatform` and are stored in the `activationPlatforms` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### activationFlowType

- **Type:** ActivationFlowType (enumeration of type string)
- **Required:** No

### activationPlatformAdditionalMetadata

- **Type:** string
- **Required:** No
- **Description:** Provides additional details about the activation platform, including subscriber override options, partner supported IDs, and file output properties such as maximum file size, compression settings, and the maximum number of records per file.

### activationPlatformConnectorType

- **Type:** ActivationPlatformConnectorType (enumeration of type string)
- **Required:** No
- **Description:** Reserved for future use.

### activationPlatformCreationType

- **Type:** ActivationPlatformCreationType (enumeration of type string)
- **Required:** No

### dataConnector

- **Type:** string
- **Required:** No
- **Description:** Reference to the ActvPfrmDataConnectorS3 metadata type, which contains S3 bucket and export directory information into which writes data.

### description

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The description for ActivationPlatform.

### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether the ActivationPlatform is enabled (`true`) or not (`false`). The default is false.

### includeSegmentNames

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to include the segment name in metadata (`true`) or not (`false`).

### logoUrl

- **Type:** string
- **Required:** No
- **Description:** URL of the logo for the activation channel destination.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name for the activation channel destination.

### notes

- **Type:** string
- **Required:** No
- **Description:** Notes for this ActivationPlartform.

### outputFormat

- **Type:** ActivationPlatformFileOutputFormat (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The output format of the file.
- **Possible values:**
  - **CSV**
  - **JSON**
  - **PARQUET**

### outputGrouping

- **Type:** ActivationPlatformFileOutputGrouping (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The grouping of the output.
- **Possible values:**
  - **PER_ACCOUNT**
  - **PER_SEGMENT**
  - **PER_USER**

### periodicRefreshFrequecy

- **Type:** ActivationPlatformPeriodicFullRefresh (enumeration of type string)
- **Required:** No
- **Description:** The frequency (in days) for periodic full refreshes when using incremental refresh mode.
- **Possible values:**
  - **REFRESH_30**
  - **REFRESH_60**

### platformProcessingType

- **Type:** ActivationPlatformProcessingType (enumeration of type string)
- **Required:** No

### platformType

- **Type:** ActivationPlatformType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of the Activation Platform.
- **Possible values:**
  - **Advertising**
  - **Analytics**
  - **Marketing**
  - **Publishing**
  - **Technology**

### refreshFrequency

- **Type:** ActivationPlatformRefreshFrequency (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Indicates how often the activation platform accepts data delivery.

Valid value is:
- **Possible values:**
  - **TWENTY_FOUR**

### refreshMode

- **Type:** ActivationPlatformRefreshMode (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Defines how the refresh method handles refreshing files.
- **Possible values:**
  - **FULL**
  - **INCREMENTAL**

## Declarative Metadata Sample Definition

The following is an example of an ActivationPlatform component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ActivationPlatform xmlns="http://soap.sforce.com/2006/04/metadata">
    <dataConnector>S3Connector</dataConnector>
    <description>Activation Platform Description</description>
    <enabled>false</enabled>
    <includeSegmentNames>false</includeSegmentNames>
    <logoUrl>link to logo</logoUrl>
    <masterLabel>MyExternalPlatform</masterLabel>
    <notes>Notes about this Platform</notes>
    <outputFormat>CSV</outputFormat>
    <outputGrouping>PER_ACCOUNT</outputGrouping>
    <refreshMode>FULL</refreshMode>
    <refreshFrequency>TWENTY_FOUR</refreshFrequency>
    <periodicRefreshFrequecy>NEVER</periodicRefreshFrequecy>
    <platformType>Advertising</platformType>
</ActivationPlatform>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>MyActivationPlatform</fullName>
    <types>
        <members>APlatform</members>
        <name>ActivationPlatform</name>
    </types>
    <types>
        <members>AccountIdField</members>
        <name>ActivationPlatformField</name>
    </types>
    <types>
        <members>S3Connector</members>
        <name>ActvPfrmDataConnectorS3</name>
    </types>
    <types>
        <members>EmailIdentifier</members>
        <name>ActvPlatformAdncIdentifier</name>
    </types>
    <types>
        <members>AccountIdFieldValue</members>
        <name>ActvPlatformFieldValue</name>
    </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

