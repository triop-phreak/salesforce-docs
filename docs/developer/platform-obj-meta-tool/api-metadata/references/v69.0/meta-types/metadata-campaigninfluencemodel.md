---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c1a60989113e94ccfe138ec4d1afbe4a9464d0c99c99625a4fd21b9558d8f4b
title: CampaignInfluenceModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-campaigninfluencemodel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-campaigninfluencemodel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9538c5327f0a0b0842570c49d1262d3fdf6c5e55a8e3275ca10490be533ed6e2
products:
  - Salesforce Platform
---

# CampaignInfluenceModel

Represents a campaign influence model used by Customizable Campaign Influence. You can’t configure Customizable Campaign Influence via the Metadata API, but you can add a campaign influence model.

**note:** This information applies only to Customizable Campaign Influence and not to [Campaign Influence 1.0](https://help.salesforce.com/s/articleView?id=sf.campaigns_influence_original.htm) .

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CampaignInfluenceModel values are stored in the `campaignInfluenceModels` directory of the corresponding package directory. The file name matches the model name, and the extension is `.campaignInfluenceModel`.

## Version

Introduced in API version 38.0.

## Fields

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the model is active. Active models can generate campaign influence records. Deactivating a model deletes its campaign influence records. Custom models are always active and this field is ignored. This field is available beginning with API version 40.0.

### isDefaultModel

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates if the model is the default model or not. Only campaign influence records associated with the default model appear on campaigns and opportunities. You can only have one default model at a time. A model must be active to become the default model.

Activating or deactivating custom models does not automatically generate or delete campaign influence records.

### isModelLocked

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates if the model is locked or not. Campaign Influence records for locked models can be manipulated only via the API.

### modelDescription

- **Type:** string
- **Required:** No
- **Description:** A description of the influence model.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique name for the model.

### recordPreference

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 41.0
- **Description:** The value of this field determines when to create campaign influence records.
- **Possible values:**
  - **AllRecords** — Creates records regardless of the revenue attribution percentage.
  - **RecordsWithAttribution** — Creates records only when the revenue attribution is greater than 0%.

## Declarative Metadata Sample Definition

The following is an example of a CampaignInfluenceModel component that represents the default Salesforce campaign influence attribution model. The default `isDefaultModel` value of `true` can be changed if another model is created and set as the default model. The `isModelLocked` value of `true` means that Campaign Influence records for this model can be seen in the UI, but not created, updated, or deleted.

```
<?xml version="1.0" encoding="UTF-8"?>
<CampaignInfluenceModel xmlns="http://soap.sforce.com/2006/04/metadata">
    <isActive>true</isActive>
    <isDefaultModel>true</isDefaultModel>
    <isModelLocked>true</isModelLocked>    <recordPreference>AllRecords</recordPreference>   
    <modelDescription>Primary Campaign gets 100% of the revenue share</modelDescription>
    <name>Salesforce Model</name>
</CampaignInfluenceModel>
```

The following is an example of a CampaignInfluenceModel component that creates an influence model called Last Touch, which will not be the default model.

```
<?xml version="1.0" encoding="UTF-8"?>
<CampaignInfluenceModel xmlns="http://soap.sforce.com/2006/04/metadata">
    <isActive>true</isActive>
    <isDefaultModel>false</isDefaultModel>
    <isModelLocked>true</isModelLocked>
    <modelDescription>This model gives 100% influence attribution to the last campaign that touched the contact.</modelDescription>
    <name>Last Touch</name>
    <recordPreference>RecordsWithAttribution</recordPreference>
</CampaignInfluenceModel>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

