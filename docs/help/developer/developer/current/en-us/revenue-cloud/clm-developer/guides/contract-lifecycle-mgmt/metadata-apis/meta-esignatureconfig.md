---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 346e50ae4516c82702a6a2f5afbb30954d6ec033e48daec92fba4df871f12971
title: ESignatureConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/metadata-apis/meta-esignatureconfig.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/meta-esignatureconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd452444c7c49624b54431d30566a8a744f1d3f422b3cf7e8bf72fe30a49f6c3
products:
  - Salesforce Contracts
---

# ESignatureConfig

Represents the settings for integrating with external eSignature providers.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ESignatureConfig components have the suffix `.eSignatureConfig` and are stored in the `eSignatureConfigs` folder.

## Version

ESignatureConfig components are available in API version 54.0 and later.

## Special Access Rules



## Fields

### configType

**Type:** ConfigType (enumeration of type string)

**Description:** Required.

Indicates the configured setting.

Possible values are `AnchorString`, `CalloutTimeout`, `EnvelopesLastPollDate`, `SignerRoles`, or `SyncFileSizeLimit`

### configValue

**Type:** string

**Description:** Required.

Indicates the value of the configured setting.

### description

**Type:** string

**Description:** The description for the configuration setting.

### groupType

**Type:** ConfigGroup (enumeration of type string)

**Description:** The description for the configuration setting.

Possible values are `AnchorTabSetting`, `CalloutConfigurationSetup`, `Envelope`, or `EnvelopeObjectLimits`

### masterLabel

**Type:** string

**Description:** Required.

Indicates the name of the setting.

### vendor

**Type:** Vendor (enumeration of type string)

**Description:** Required.

The provider type to which the configuration setting belongs. Currently only `DocuSign` is supported.

## Declarative Metadata Sample Definition

The following is an example of an ESignatureConfig component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<ESignatureConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <configType>AnchorString</configType>
    <groupType>AnchorTabSetting</groupType>
    <configValue>12345</configValue>
    <masterLabel>DocuSignAnchorString</masterLabel>
    <vendor>DocuSign</vendor>
    <description>testdescription</description>
</ESignatureConfig>

```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ESignatureConfig</name>
    </types>
    <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

### Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

