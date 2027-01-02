---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2c4325564b19d7945101147e2a6bcccd26543dbeb7c62acfa51f89c1ff0dbe9
title: VPL_UpdateInteractionTopics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpl-updateinteractiontopics.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpl-updateinteractiontopics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bdbfb0769907f579cbaa1c6f20f0a193767dace84f1b75c01374f1311920bc2
products:
  - Media
---

# VPL_UpdateInteractionTopics

This Integration Procedure is used to update interaction topics.

## Sample Input


```nolang
{
    "interactionTopicId": "a1R5w000006mvWFEAY",
    "outcome": "Verified"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|interactionTopicId|Required|
|outcome|Required|

## Sample Output


```nolang
{
  "ineractionStatus": {
    "UpsertSuccess": true,
    "vlocity_cmt__Outcome__c": "Verified",
    "Id": "a154x000000f4gMAAQ"
  }
}

```

## Called By

-   Flows:


    -   Agent console: Home page


## Calls

-   Data Mapper: VPL-UpdateInteractionTopic


