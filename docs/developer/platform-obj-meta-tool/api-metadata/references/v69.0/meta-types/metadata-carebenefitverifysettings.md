---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aacbeb610b1736c0c04ad8259b8ebc533289e4ab43fdfd40a3637c2ef8749cd0
title: CareBenefitVerifySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-carebenefitverifysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-carebenefitverifysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1199ef73eca68649f144672635e536794aa6678a20a5fc4a1a17c6006d206e53
products:
  - Salesforce Platform
---

# CareBenefitVerifySettings

Represents the configuration settings for benefit verification requests.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CareBenefitVerifySettings components have the suffix `.careBenefitVerifySettings` and are stored in the `careBenefitVerifySettings` folder.

## Version

Introduced in API version 52.0.

## Fields

### codeSetType

- **Type:** string
- **Required:** No
- **Description:** Specifies the code set type for the benefits verification service type codes.

### defaultNpi

- **Type:** string
- **Required:** No
- **Description:** Default National Provider Identifier to be used in the benefits verification request.

### generalPlanServiceTypeCode

- **Type:** string
- **Required:** No
- **Description:** Service type code for the plan benefits as a whole.

### isDefault

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this record is the default verification service `(true)` or not `(false)`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the benefits verification service.

### organizationName

- **Type:** string
- **Required:** No
- **Description:** Specifies the organization name for the benefits verification request service.

### serviceApexClass

- **Type:** string
- **Required:** No
- **Description:** Apex class used to access the benefits verification service.

### serviceNamedCredential

- **Type:** string
- **Required:** No
- **Description:** Credential used to access the benefits verification service.

### serviceTypeSourceSystem

- **Type:** string
- **Required:** No
- **Description:** Service type code for the plan benefits as a whole.

### uriPath

- **Type:** string
- **Required:** No
- **Description:** Link to payer endpoint.

## Declarative Metadata Sample Definition

This is an example of a CareBenefitVerifySettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CareBenefitVerifySettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <generalPlanServiceTypeCode>abc</generalPlanServiceTypeCode>
    <isDefault>true</isDefault>
    <masterLabel>test</masterLabel>
    <serviceApexClass>TestApexClass</serviceApexClass>
    <serviceNamedCredential>test</serviceNamedCredential>
    <uriPath>efgh</uriPath>
    <serviceTypeSourceSystem>Lorem ipsum dolor</serviceTypeSourceSystem>
    <codeSetType>Code set</codeSetType>
    <defaultNpi>Npi info</defaultNpi>
    <organizationName>Organization name</organizationName>
</CareBenefitVerifySettings>
```

This is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CareBenefitVerifySettings</name>
    </types>
    <types>
        <members>*</members>
        <name>ApexClass</name>
    </types>
    <types>
        <members>*</members>
        <name>NamedCredential</name>
    </types>
    <version>52.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

