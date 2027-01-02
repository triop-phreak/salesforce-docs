---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ac6a604889edaf161a04bfedd429b76dab44121bc4aeb430f5fcf498c0220d4
title: OmniInteractionAccessConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/metadata-types/meta-omniinteractionaccessconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/meta-omniinteractionaccessconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26f5be60cceb364ee09da2739b5586f0b586c928497b59b21d887c78b4e29f1a
products:
  - Industry Solutions
---

# OmniInteractionAccessConfig

Represents configuration settings for access to Omnistudio FlexCard caching and data sources.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

OmniInteractionAccessConfig components have the suffix `.omniInteractionAccessConfig` and are stored in the `OmniInteractionAccessConfig` folder.

## Version

OmniInteractionAccessConfig components are available in API version 53.0 and later.

## Special Access Rules

OmniInteractionAccessConfig is available if your org has the Omnistudio platform license and related addon and user licenses.

## Fields

### configName

- **Field Type**: string
- **Description**: Not used.

### isAsyncCardCachingEnabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, enables asynchronous FlexCard caching.
- **Default value**: `false`

### isCardApexRemoteDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables remote Apex method calls for FlexCards.
- **Default value**: `false`

### isCardCacheDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables FlexCard caching.
- **Default value**: `false`

### isCardDataTfrmDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables Data Mapper data sources for FlexCards.
- **Default value**: `false`

### isCardIntegrationProcDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables Integration Procedure data sources for FlexCards.
- **Default value**: `false`

### isCardRestApiDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables REST calls for FlexCards.
- **Default value**: `false`

### isCardSoqlDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables SOQL queries for FlexCards.
- **Default value**: `false`

### isCardSoslDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables SOSL queries for FlexCards.
- **Default value**: `false`

### isCardStreamingApiDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables Streaming API calls for FlexCards.
- **Default value**: `false`

### isDataTfrmEncrpFieldsDisabled

- **Field Type**: boolean
- **Description**: Required. If set to `true`, disables Data Mapper field encryption for FlexCards.
- **Default value**: `false`

### masterLabel

- **Field Type**: string
- **Description**: Required. The name of the setting. The value is `Profile_`_ProfileId_, `User_`_UserId_, or `Org_Wide`.

### setupOwner

- **Field Type**: string
- **Description**: The ID of the profile, user, or org to which the settings apply.

## Declarative Metadata Sample Definition

The following is an example of an OmniInteractionAccessConfig component.



```nolang
<?xml version="1.0" encoding="UTF-8"?>
<OmniInteractionAccessConfig xmlns="http://soap.sforce.com/2021/10/metadata">
   <isAsyncCardCachingEnabled>false</isAsyncCardCachingEnabled>
   <isCardApexRemoteDisabled>false</isCardApexRemoteDisabled>
   <isCardCacheDisabled>false</isCardCacheDisabled>
   <isCardDataTfrmDisabled>false</isCardDataTfrmDisabled>
   <isCardIntegrationProcDisabled>false</isCardIntegrationProcDisabled>
   <isCardRestApiDisabled>false</isCardRestApiDisabled>
   <isCardSoqlDisabled>false</isCardSoqlDisabled>
   <isCardSoslDisabled>false</isCardSoslDisabled>
   <isCardStreamingApiDisabled>false</isCardStreamingApiDisabled>
   <isDataTfrmEncrpFieldsDisabled>false</isDataTfrmEncrpFieldsDisabled>
   <masterLabel>Profile_00eB0000000ijOH</masterLabel>
   <setupOwner>00eB0000000ijOH</setupOwner>
</OmniInteractionAccessConfig>
```

The following is an example `package.xml` that references the previous definition.



```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2021/10/metadata">
    <types>
        <members>*</members>
        <name>OmniInteractionAccessConfig</name>
    </types>
    <version>53.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
