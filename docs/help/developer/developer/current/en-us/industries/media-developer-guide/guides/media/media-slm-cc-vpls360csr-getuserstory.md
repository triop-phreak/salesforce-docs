---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0cf6a8ecdaae7b8232d7d006caf16cf8f47a2cecfc5283ecaa8eb3c5b3d1767
title: vpls360csr_GetUserStory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-vpls360csr-getuserstory.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-vpls360csr-getuserstory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efde8c2811d4b41b14bdf2b326d3163588a2acd2bc958683666fa29770ce3cb2
products:
  - Media
---

# vpls360csr_GetUserStory

This Integration Procedure is used in the agent console to get the details of the customer story.

## Sample Input


```nolang
{
    "ObjectId": "a1S4W000006A1eAUAS",
    "StoryContext": "Account",
    "pageSize": "10"
}

```

|Parameter|Required/Optional|
|---------|-----------------|
|ObjectId|Required|
|pageSize|Required|
|StoryContext|Required|

## Sample Output


```nolang
{
  "Stories": [
    {
      "title": null,
      "summaryLabelMap": {
        "Title_Highlight": "Outcome",
        "Title": "Process Name"
      },
      "summaryFieldMap": {
        "Title_Highlight": "VPL_Outcome__c",
        "Title": "VPL_ProcessName__c"
      },
      "subtitle": null,
      "strActivityDate": "12/21/2020, 7:39 AM",
      "parentObjAPIName": "Account",
      "parentName": null,
      "parentId": "0014W00002BvqD1QAJ",
      "ownerValueMap": null,
      "owner": "",
      "onGoing": false,
      "objType": "vlocity_cmt__CustomerInteractionTopic__c",
      "objAPIName": "vlocity_cmt__CustomerInteractionTopic__c",
      "navigateLink": null,
      "monthNameLastActivityDate": "Dec 21, 2020",
      "monthDayLastActivityDate": "Dec 21",
      "modified": "Last Modified By Manju J on 2020-12-21 15:39:17",
      "longLastActivityDate": "1608565157",
      "localTime": "07:39:17.000Z",
      "localDate": "2020-12-21",
      "LastActivityDate": "2020-12-21T15:39:17.000Z",
      "indicators": {},
      "imageRef": null,
      "Id": "a1R4W000004cwF8UAI",
      "highlight": null,
      "formatedLastActivityDate": "12/21/2020",
      "filterDummy": "Allvlocity_cmt__CustomerInteractionTopic__c",
      "editFields": null,
      "detailValueMap": null,
      "detailFieldList": [],
      "activityType": null,
      "actionFields": []
    }
]
 "StoryTitle": null
}

```

## Called By

-   Flows:


    -   Agent console: Customer Story


## Calls

-   Data Mapper: VPL-GetStoryAccountId

-   Data Mapper: VPL-GetSubscriptionDetails

-   Remote Action:


    -   Class: StoryListHandler

    -   Method: getStories


