---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7694789cc095f5036e6ee0f1e6744a2c37a0f98dfec5f156aef98ee28757a911
title: LiveChatDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-livechatdeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatdeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f7cd63633d26a2ff626cf922c02ae90a8696ed127a0fb6b932a2381fcb15421
products:
  - Salesforce Platform
---
# LiveChatDeployment

Represents the general settings for deploying Live Agent on a website.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `query()`, `update()`, `retrieve()`

## Fields

### BrandingId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the static image resource that’s displayed in the chat window.
- **Relationship name:** Branding
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-staticresource.html)

### ConnectionTimeoutDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** Indicates the amount of time before the chat times out, in seconds.

### ConnectionWarningDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 38.0
- **Description:** Indicates the amount of time before a time-out warning is displayed to the agent, in seconds.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### Domains

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A comma-separated list of domains the deployment is allowlisted for. Leave this blank to allow the deployment to be used on any domain.

### HasTranscriptSave

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether visitors can download and save transcripts from the chat window.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the deployment.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the deployment

### MobileBrandingId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the static image resource displayed in the mobile version of the chat window.
- **Relationship name:** MobileBranding
- **Relationship type:** relationship
- **Refers to:** [StaticResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-staticresource.html)

### OptionsDisplayQueuePos

- **Type:** boolean

### OptionsHasPrechatApi

- **Type:** boolean
- **Properties:** Create, Filter
- **Description:** Determines whether developers can access the Pre-Chat API.

### SessionTimeout

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 36.0

### SiteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The record ID of the site used for loading static resources.
- **Relationship name:** Site
- **Relationship type:** relationship
- **Refers to:** [Site](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-site.html)

### UrlPrefix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 33.0

### WindowTitle

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The text displayed in the title bar of the browser window used to launch the chat window.

## Usage

Use this object to query and manage live chat deployments.

