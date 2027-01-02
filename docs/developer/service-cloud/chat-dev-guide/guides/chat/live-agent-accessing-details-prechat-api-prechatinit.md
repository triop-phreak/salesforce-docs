---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b78631f25acf2d09fae5eabf5978de3b859d189e81a84028ddc72f9379fcd38
title: preChatInit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/chat-dev-guide/guides/chat/live-agent-accessing-details-prechat-api-prechatinit.md
canonical_url: https://developer.salesforce.com/docs/service/chat-dev-guide/guide/live-agent-accessing-details-prechat-api-prechatinit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e4f6511cef6a4bd614e256857a4395aa6e26e12f25d4171aa0310c40c5726af
products:
  - Service Cloud
---

# preChatInit

Use the preChatInit method to access the deployment information that has been passed into the chat through the addCustomDetail Deployment API method.

## Usage

Extracts chat deployment information, including Custom Details, for use with pre-chat. When you use `preChatInit`, include the prechat.js file in the same Apex page and with the same path as the deployment.js file.

Available in API versions 29.0 and later.

## Syntax

<code>liveagent.details.preChatInit(<strong>String</strong> chatUrl, <strong>function</strong> detailCallback, (optional) <strong>String</strong> chatFormName)</code>

## Parameters

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`chatUrl`|String|The URL of the chat to retrieve custom details from.|Available in API versions 29.0 and later.|
|[`detailCallback`](#detailcallback)|String|Name of the JavaScript function to call upon completion of the method.|Available in API versions 29.0 and later.|
|(Optional) `chatFormName`|String|The name of the HTML form tag for the pre-chat form to which to incorporate the custom details.|Available in API versions 29.0 and later.|

## Responses

|Name|Type|Description|Available Versions|
|----|----|-----------|------------------|
|`details`|Object|An object containing the deployment information included in the pre-chat form using the preChatInit method.|Available in API versions 29.0 and later.|

## `detailCallback`

The `detailCallback` method specifies the behavior that occurs after the preChatInit method returns the `details` object.

|Syntax|Parameters|Description|Available Versions|
|------|----------|-----------|------------------|
|`function myCallBack(details) { // Customer specific code }`|[`details`](#responses)|Specifies the actions to occur after the custom details are retrieved using the preChatInit method.|Available in API versions 29.0 and later.|

