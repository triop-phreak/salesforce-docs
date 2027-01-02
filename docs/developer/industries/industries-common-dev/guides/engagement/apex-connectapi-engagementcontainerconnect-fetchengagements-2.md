---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fb3625c64c69d80f04098c693ff4405d91158de24c27101062a4219c9ee4627
title: fetchEngagements(engagementInteractionId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/engagement/apex-connectapi-engagementcontainerconnect-fetchengagements-2.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-engagementcontainerconnect-fetchengagements-2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ca0dc488a6d6b6f94c0b0caf29463878593bba2a0550b7fc066f41d19980103
products:
  - Industry Solutions
---

# `fetchEngagements(engagementInteractionId)`

Get an engagement interaction record.

## API Version

55.0

## Requires Chatter

No

## Signature

`public static ConnectApi.EngagementInteractionFetchOutput fetchEngagements(String engagementInteractionId)`


## Parameters

- _engagementInteractionId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    The unique external identifier of an engagement interaction.Description

## Return Value

Type: [`ConnectApi.EngagementInteractionFetchOutput`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-engagement-interaction-fetch-output.md)

## Example



```nolang
ConnectApi.EngagementInteractionFetchOutput  output = ConnectApi.EngagementContainerConnect.fetchEngagements('<EngagementInteractionId>');
```
