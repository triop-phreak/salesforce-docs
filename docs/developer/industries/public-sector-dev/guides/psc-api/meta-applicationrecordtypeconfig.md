---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 185abd5845a1c389ba63479c3f9f6342924c539f3fe0c9df79cb2f6ac7155aba
title: ApplicationRecordTypeConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/meta-applicationrecordtypeconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/meta-applicationrecordtypeconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3154c9d46b7c30d912ce6e00ecd993b0f52ca327e70146dc53b91a89c43bb229
products:
  - Public Sector
---

# ApplicationRecordTypeConfig

Configuration that maps object record types to an application. This object is available in API version 57.0 and later.



## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ApplicationRecordTypeConfig components have the suffix `.applicationRecordTypeConfig` and are stored in the `ApplicationRecordTypeConfig` folder.

## Version

ApplicationRecordTypeConfig components are available in API version 57.0 and later.

## Special Access Rules

You must have ApplicationRecordTypeConfigAccess org access to use this metadata type.

## Fields

### applicationObjectName

-   **Field Type**: ApplicationObjectName (enumeration of type string)
-   **Description**: Required. Objects used by Licensing and Permitting Management and Emergency Response Management.
-   **Possible values**:

    -   `BusinessLicenseApplication`
    -   `IndividualApplication`

### applicationUsageType

-   **Field Type**: ApplicationUsageType (enumeration of type string)
-   **Description**: Required. Count of application records used.

    Values are:

    -   `BA`- Benefit Assistance
    -   `CCM`- Composable Case Management
    -   `EDU`- Education Cloud
    -   `ERM`- Emergency Response Management
    -   `Grantmaking`
    -   `HC`- Health Cloud
    -   `LPI`- Licensing, Permitting, and Inspections

### recordTypeName

-   **Field Type**: string
-   **Description**: Required. The name of the record type that was created for Individual Application.

## Declarative Metadata Sample Definition

The following is an example of an ApplicationRecordTypeConfig component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<ApplicationRecordTypeConfig xmlns="http://soap.sforce.com/2006/04/metadata">

    <applicationUsageType>LPI</applicationUsageType>
    <applicationObjectName>IndividualApplication</applicationObjectName>
    <recordTypeName>IADriversLicense</recordTypeName>
</ApplicationRecordTypeConfig>

```

The following is an example `package.xml` that references the previous definition.


```xml
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ApplicationRecordTypeConfig</name>
    </types>
    <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

