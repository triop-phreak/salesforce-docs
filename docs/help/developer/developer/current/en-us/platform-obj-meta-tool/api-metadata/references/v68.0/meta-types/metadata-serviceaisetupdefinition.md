---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b3299b20d733e5fb9428ca4064e4a6bdfbd1351c2150a65a96eb44bf283834b
title: ServiceAISetupDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-serviceaisetupdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-serviceaisetupdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 241e19150bdf6501974c9a64c21c13f5b21a4f8c6bc73282fff6841df152874d
products:
  - Salesforce Platform
---
# ServiceAISetupDefinition

Represents settings for an Einstein for Service feature such as Einstein Article Recommendations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ServiceAISetupDefinition components have the suffix `.serviceAISetupDescription` and are stored in the `serviceAISetupDescriptions` folder.

## Version

Introduced in API version 51.0.

## Special Access Rules

This type is available only when an org is configured to access the application in the `appSourceType` field. For example, if `appSourceType` is set to ARTICLE_RECOMMENDATION, this type is available only if Einstein Article Recommendations is enabled in the org and the Main Services Agreement has been accepted.

## Fields

### appSourceType

- **Type:** ApplicationSourceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The target application for the configuration.
- **Possible values:**
  - **REPLY_RECOMMENDATION** — Einstein Reply Recommendations
  - **ARTICLE_RECOMMENDATION** — Einstein Article Recommendations
  - **UTTERANCE_RECOMMENDATION** — Einstein Bot utterances
  - **FAQ** — Einstein Bot frequently asked questions

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. A reference to the configuration.

### setupStatus

- **Type:** ServiceAISetupDefStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The status of the configuration.
- **Possible values:**
  - **FIELDS_SELECTED**
  - **TRAINING**
  - **READY_TO_ACTIVATE**
  - **SERVING**
  - **RETIRED**
  - **ARCHIVED**
  - **READY_FOR_REVIEW**

### supportedLanguages

- **Type:** string
- **Required:** No
- **Description:** Required when `appSourceType` is `ARTICLE_RECOMMENDATION`. Language codes for selected and supported languages.

## Declarative Metadata Sample Definition

Here’s an example of a ServiceAISetupDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ServiceAISetupDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <appSourceType>ARTICLE_RECOMMENDATION</appSourceType>
    <name>SA1601228426202</name>
    <setupStatus>ARCHIVED</setupStatus>
    <supportedLanguages>en,de,fr,it,es,pt,nl</supportedLanguages>
</ServiceAISetupDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ServiceAISetupDefinition</name>
    </types>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

