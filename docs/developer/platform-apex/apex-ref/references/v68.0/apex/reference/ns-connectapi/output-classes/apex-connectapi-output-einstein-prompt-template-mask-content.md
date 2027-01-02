---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12c2e6fd5f1bbc518c162bc178a988d5fc5d02801802fcb133fed94e1bf53191
title: ConnectApi.​EinsteinPrompt​TemplateMask​Content​Representation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-einstein-prompt-template-mask-content.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-mask-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 115af7b5069a528e9d9f897bd16f15d07db80a2720c3e284138753ac42d8ed9c
products:
  - Salesforce Platform
---

# ConnectApi.​EinsteinPrompt​TemplateMask​Content​Representation

Generated response with masked data and masking information for a prompt template.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`content`|String|Text of generated response or resolved prompt template with masked data.|61.0|
|`moderation​Settings`|[`ConnectApi.​EinsteinPrompt​TemplateMaskSettings​Representation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-einstein-prompt-template-mask-settings.md)|Data masking settings for the specified prompt template.|61.0|
|`role`|String|Role in the Salesforce role hierarchy of the user executing the prompt template.|61.0|

