---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86291a7360d867e8b7f10a2f4816f7e34e5e9d0bf555cfdce80d846e2e589807
title: setCustomVariable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-automated-chat-invitations-api-setcustomvariable.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-automated-chat-invitations-api-setcustomvariable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c731e9d44f4321b26344e501e24210aa0f84a56481b1059459899ba3e18cfaa7
products:
  - Service Cloud
---

# setCustomVariable

Use the `setCustomVariable` method to create customized criteria in your sending rules that must be met in order for your automated invitation to be sent to customers.

## Usage

Creates customized criteria in your sending rules that must be met in order for your automated invitation to be sent to customers. Specifies the comparison values for custom variables used in criteria for your sending rules. Available in API versions 28.0 and later.

## Syntax

<code><strong>void</strong> setCustomVariable(<strong>String</strong> variableName, <strong>Object</strong> value)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`variableName`|String|The name of the customized criteria for your custom sending rule.|Available in API versions 28.0 and later.|
|`value`|Object|The comparison value for your custom sending rule.|Available in API versions 28.0 and later.|

