---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 045febfd25813f933a6804a59db7282c2873c7b61495079a62dd3e5f1eebc168
title: addCustomDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-customizing-visitor-details-api-addcustomdetail.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-customizing-visitor-details-api-addcustomdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aa27d081783a82424f3fde27d19a6d152ab7164ecfdfa18c2394f05b12aca85
products:
  - Service Cloud
---

# addCustomDetail

Use the `addCustomDetail` method to add custom details for each chat visitor.

## Usage

Adds a new custom detail for the chat visitor. The Custom Detail is displayed to agents in the footer widget and in the Chat Details page in the Salesforce Console while the chat is active. Available in API versions 28.0 and later.

## Syntax

<code>addCustomDetail(<strong>String</strong> label, <strong>String</strong> value, (optional) <strong>Boolean</strong> displayToAgent)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`label`|String|The label for the custom detail—for example, `"Name"`.|Available in API versions 28.0 and later.|
|`value`|String|The value of the custom detail—for example, `"John Doe"`.|Available in API versions 28.0 and later.|
|(Optional) `displayToAgent`|Boolean|Specifies whether to display the custom details that customers provide in a pre-chat form to the agent (`true`) or not (`false`).|Available in API versions 29.0 and later.|

