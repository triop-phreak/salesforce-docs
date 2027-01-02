---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23c21c4120b4003ba87f6713730f539d6758c12d42f198aa698a5371563681aa
title: VPL-CreateCustomerInteractionTopicInOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-createcustomerinteractiontopicinos.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-createcustomerinteractiontopicinos.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d1c6d7ec05675e319410d53d3becb78c1de1cda230481141d845c734f7d7528
products:
  - Media
---

# VPL-CreateCustomerInteractionTopicInOS

This Integration Procedure creates a topic ID for a customer interaction.

## Sample Input


```nolang
{
    "VLocityNoRootNode": {},
    "interactionId": "a1S4W000006A1aIUAS",
    "outcome": "Canceled",
    "process": "Buy Add-On",
    "reason": "",
    "subscriptionId": "",
    "ws": "/lightning/r/vlocity_cmt__CustomerInteraction__c/a1S4W000006A1aIUAS/view"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|interactionId|Required|
|outcome|Required|
|process|Required|
|reason|Required|
|subscriptionId|Required|
|VLocityNoRootNode|Required|
|ws|Required|

## Sample Output


```nolang
{
  "AccountId": "",
  "ContactId": "",
  "interactionId": "a1S4W000006A1aIUAS",
  "interactionTopicId": "a1R4W000004cw9UUAQ"
}

```

## Called By

-   Flows:


    -   Agent console: Customer topic


## Calls

-   Data Mapper: VPL-CreateInteractionTopic


