---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca9b040b3c4b56f75eeb2f3f067f16252f716af698fabfbd0249d95a427b0eef
title: reloadFrame() for Salesforce Classic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-reloadframe.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-reloadframe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbe1ad046d5ce08a9bb71b2e364e6f3b6544283d4e7c2098a7c3baf377393f8e
products:
  - Service Cloud
---

# reloadFrame() for Salesforce Classic

## Usage

Reloads the frame that contains the page making the call. This method is available only if the record is displayed with a feed-based layout. This method is available in API version 34.0 or later.

## Syntax

```javascript
sforce.interaction.entityFeed.reloadFrame()
```

## Arguments

None.

## Sample Code–JavaScript


```visualforce
<apex:page standardController="Case">
    <apex:includeScript value="/support/api/34.0/interaction.js"/>
    <a href"javascript:void(0); onclick="sforce.interaction.entityFeed.reloadFrame();">
    Reload</a>
</apex:page>
```

## Response

None.

