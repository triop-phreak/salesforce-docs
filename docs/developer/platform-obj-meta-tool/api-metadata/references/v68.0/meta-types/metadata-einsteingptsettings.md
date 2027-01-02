---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59f46edeef613e0ebb40aae39030b5c7be42fd390cf438acd3ef62f3efb7cecc
title: EinsteinGptSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-einsteingptsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-einsteingptsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3b0eb560bc7eeffea5f02b15db9daaae2898126d1637b0455ffedf3a617e357
products:
  - Salesforce Platform
---
# EinsteinGptSettings

Represents settings for Einstein Generative AI features in an org. This type extends the Metadata metadata type and inherits its `fullName` field

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EinsteinGptSettings values are stored in the `EinsteinGpt.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 61.0.

## Fields

### disableAIProvAWSBedrock

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether AWS Bedrock is turned off and access to its models are blocked. The default value is `false`.

### disableAIProvAzureOpenAI

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Azure OpenAI is turned off and access to its models are blocked. The default value is `false`.

### disableAIProviderRegionFallback

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the fallback of Azure OpenAI requests outside the model endpoint region for your org is turned off. The default value is `false`.

### disableAIProvOpenAI

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether OpenAI is turned off and access to its models are blocked. The default value is `false`.

### disableAIProvVertexGemini

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Vertex AI (Google) is turned off and access to its models are blocked. The default value is `false`.

### enableAIModelBeta

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to turn on beta models for Einstein generative AI features. The default value is `false`.

### enableEinsteinGptAllowUnsafePTInputChanges

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### enableEinsteinGPTDeployPromptTemplatesAsActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to turn on the Deploy Active Prompt Template Versions Only setting. Deploys only the active version of prompt templates to this org, and skips inactive versions. If a template doesn't have an active version, the deployment fails. The default value is `false`.

### enableEinsteinGptGlobalLangSupport

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to turn on global languages with prompt templates. The default value is `false`.

### enableEinsteinGptPlatform

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to turn on generative AI features across Salesforce. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an EinsteinGptSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<EinsteinGptSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableEinsteinGptGlobalLangSupport>true</einsteinAgentRecommendations>
    <enableEinsteinGptPlatform>true</reRunAttributeBasedRules>
</EinsteinGptSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>EinsteinGpt</members>
        <name>Settings</name>
    </types>
    <version>63.0</version>
</Package>
```

