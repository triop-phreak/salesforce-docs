---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa09d23397be2190f88b6006020602c939582c6391a5a4473f50cf6956a07167
title: ExternalAIModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-externalaimodel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externalaimodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fafc431733b9892b7c538159e1c95081b4015f207a758ef55644b88dd25a980d
products:
  - Salesforce Platform
---

# ExternalAIModel

Represents the state of a given model for an Einstein for Service feature, such as Einstein Reply Recommendations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExternalAIModel components have the suffix `.externalAIModel` and are stored in the `externalAIModels` folder.

## Version

Introduced in API version 51.0.

## Special Access Rules

This type is available only when an org is configured to access the application in the `applicationSourceType` field. For example, if `applicationSourceType` is set to `ARTICLE_RECOMMENDATION`, this type is available only if Einstein Article Recommendations is enabled in the org and the Main Services Agreement has been accepted.

## Fields

### applicationSourceType

- **Type:** ApplicationSourceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The target application for the configuration.
- **Possible values:**
  - **REPLY_RECOMMENDATION** — Einstein Reply Recommendations
  - **ARTICLE_RECOMMENDATION** — Einstein Article Recommendations
  - **UTTERANCE_RECOMMENDATION** — Einstein Bot utterances
  - **FAQ** — Einstein Bot frequently asked questions

### externalModelKey

- **Type:** string
- **Required:** Yes
- **Description:** - Required. Unique key which identifies external model corresponding this applicationType

### externalModelStatus

- **Type:** ExternalModelStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The current state of a given model.
- **Possible values:**
  - **DISABLED**
  - **ENABLED**
  - **PAUSED**

### name

- **Type:** string
- **Required:** Yes
- **Description:** - Required. A reference to the configuration.

### threshold

- **Type:** double
- **Required:** No
- **Description:** - Threshold override value for this model. Nillable.

### trainingJobName

- **Type:** string
- **Required:** No
- **Description:** - Training job path corresponding to the given model. Nillable.

## Declarative Metadata Sample Definition

The following is an example of an ExternalAIModel component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExternalAIModel xmlns="http://soap.sforce.com/2006/04/metadata">
    <applicationSourceType>REPLY_RECOMMENDATION</applicationSourceType>
    <externalModelKey>0f16dea6-b886-44df-9cfa-4d96b51d6594</externalModelKey>
    <externalModelStatus>ENABLED</externalModelStatus>
    <name>SR1601228426202</name>
    <threshold>0.9</threshold>
    <trainingJobName>TestJob</trainingJobName>
</ExternalAIModel>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExternalAIModel</name>
    </types>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

