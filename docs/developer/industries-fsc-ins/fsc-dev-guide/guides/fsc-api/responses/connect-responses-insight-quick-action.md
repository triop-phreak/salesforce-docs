---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 873338a38264e38fdf97fc2c7182c74dee1550a4c42a673f5af5eb174926af1c
title: Insight Quick Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-insight-quick-action.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-insight-quick-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 064389fec399fba781c5daa3e94f8f065bda1a6f83d0846a25a4cf3d39243c0b
products:
  - Financial Services
---

# Insight Quick Action

Output representation of the details of a recommended action associated with an insight.

## JSON Example


```nolang
{
          "actionDefinitionId": "0jk5g000000ABcDAAW",
          "name": "Schedule Review",
          "capabilityType": "QuickAction",
          "capabilityApiName": "Global.NewEvent",
          "displayOrder": 1
        }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`actionDefinitionId`|String|ID of the action definition that defines this quick action.|Big, 67.0|67.0|
|`capabilityApiName`|String|API name of the capability that this action invokes. For example, Global.NewEvent or Global.NewTask. You can use this to invoke the action programmatically. Shows null when no capability is set.|Big, 67.0|67.0|
|`capabilityType`|String|Type of capability, such as QuickAction.|Big, 67.0|67.0|
|`displayOrder`|Integer|Order in which the action appears on the UI.|Big, 67.0|67.0|
|`name`|String|Display name of the action.|Big, 67.0|67.0|

