---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac6614f5dcc91bf8f14e995db0bc3103ff58b586302c4b12943483592b16f8a9
title: deleteEngagements(engagementInteractionId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-engagementcontainerconnect-deleteengagements-1.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-engagementcontainerconnect-deleteengagements-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ba3c2181598ff0e85337978d74e9d42b1d66819912647f9ca981ebb0067f39f
products:
  - Industry Solutions
---

# `deleteEngagements(engagementInteractionId)`

Delete an engagement interaction record.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static Void deleteEngagements(String engagementInteractionId)`


## Parameters

- _engagementInteractionId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    The unique external identifier of an engagement interaction.

## Return Value

Type: Void

## Example



```apex
ConnectApi.EngagementContainerConnect.deleteEngagements('<EngagementInteractionId>');
```
