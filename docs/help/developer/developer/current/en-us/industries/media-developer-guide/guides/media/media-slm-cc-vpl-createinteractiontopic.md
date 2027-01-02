---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01041a054880897267a0d0710d622e494bd1b4621c8e4c323c42025ba7e29141
title: VPL-CreateInteractionTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-createinteractiontopic.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-createinteractiontopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27f075c735e9b06847d6d3852ae5e1f743c0e022499b4d0603c99b21ebd205f0
products:
  - Media
---

# VPL-CreateInteractionTopic

This Omnistudio Data Mapper is used in the agent console to load the interaction topic ID for an account.

## Sample Input


```nolang
{
  "interactionId": "a1S4W000006A2DPUA0",
  "outcome": "Initiated",
  "process": "Manage Features"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|itemId|Required|

## Sample Output


```nolang
1- vlocity_cmt__CustomerInteractionTopic__c: a1R4W000004cxQBUAY
```

## Called By

-   Workflow: Agent console; Customer Topic


    -   Integration Procedure: VPL-CreateCustomerInteractionTopicInOS


