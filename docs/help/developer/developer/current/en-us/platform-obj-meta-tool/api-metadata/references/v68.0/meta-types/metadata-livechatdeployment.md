---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edb67059870b05c777438ced935858685457dbc46337de90aa31e847cecf97e7
title: LiveChatDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-livechatdeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-livechatdeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bba5366a87fe70402935c9d7d704fff588e2a94b48e09abd7d02129550168ea9
products:
  - Salesforce Platform
---
# LiveChatDeployment

Represents the configuration settings for a specific Chat deployment, such as the branding image for the deployment and whether or not chat transcripts are automatically saved.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LiveChatDeployment values are stored in the `<developer_name>.liveChatDeployment` file in the `liveChatDeployments` directory.

## Version

Introduced in API version 28.0.

## Fields

### brandingImage

- **Type:** string
- **Required:** No
- **Description:** Specifies the branding image for the deployment.

### connectionTimeoutDuration

- **Type:** int
- **Required:** No
- **Description:** Indicates the amount of time before the chat times out, in seconds.

### connectionWarningDuration

- **Type:** int
- **Required:** No
- **Description:** Indicates the amount of time before a time-out warning is displayed to the agent, in seconds.

### displayQueuePosition

- **Type:** boolean
- **Required:** No
- **Description:** (Pilot) Determines whether a customer’s queue position is displayed in a standard chat window while the customer waits for an agent to respond to the chat request (`true`) or not (`false`). This field is available as a pilot in API version 32.0. To enable this field, contact Salesforce.

### domainWhiteList

- **Type:** [LiveChatDeploymentDomainWhitelist](#livechatdeploymentdomainwhitelist-type)
- **Required:** No
- **Description:** Specifies the list of domains that can host the deployment.

### enablePrechatApi

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether or not the pre-chat API is enabled for the deployment (`true`) or not (`false`).

### enableTranscriptSave

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether chat transcripts are automatically saved after a chat ends (`true`) or not (`false`).

### label

- **Type:** string
- **Required:** Yes
- **Description:** Specifies the name of the deployment.

### mobileBrandingImage

- **Type:** string
- **Required:** No
- **Description:** Specifies the branding image for the deployment that appears when customers access the deployment on a mobile device.

### site

- **Type:** string
- **Required:** No
- **Description:** Specifies the site that hosts the images for the deployment. You must have the CustomDomain permission enabled in your organization before you can use a Salesforce site with Chat.

### windowTitle

- **Type:** string
- **Required:** Yes
- **Description:** Specifies the title of the window associated with the deployment.

## LiveChatDeploymentDomainWhitelist Type

Represents a Chat deployment’s domain whitelist.

### Fields

#### domain

- **Type:** string[]
- **Required:** No
- **Description:** Specifies a domain that can host the deployment.

## Declarative Metadata Sample Definition

This is a sample of a `liveChatDeployment` file.

```
<?xml version="1.0" encoding="UTF-8"?>
<LiveChatDeployment xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>My Deployment 1</label>
    <brandingImage>pkb_image_bannerBg</brandingImage>
    <mobileBrandingImage>pkb_image_bgBottom</mobileBrandingImage>
    <domainWhiteList>
        <domain>mydomain</domain>
        <domain>test</domain>
    </domainWhiteList>
    <enableTranscriptSave>true</enableTranscriptSave>
    <site>GL_Knowledge_Base</site>
    <windowTitle>My window title</windowTitle>
</LiveChatDeployment>
```

**note:** If you update your deployment through the Metadata API, be sure to update all Web pages that use the same deployment code.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

