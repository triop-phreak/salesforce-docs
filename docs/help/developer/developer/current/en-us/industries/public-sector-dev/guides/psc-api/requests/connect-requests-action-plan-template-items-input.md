---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c5f4592ad7164e45580e58e60d2b25b8ada2a25b0653ff63066dce3c53f9b98
title: Action Plan Template Items Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/requests/connect-requests-action-plan-template-items-input.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-action-plan-template-items-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c4e809a82716877bb5afab5145c76edc0cfc322c8c79dd2b8422e7d5fb26951
products:
  - Public Sector
---

# Action Plan Template Items Input

Input representation for an Action Plan record.

## JSON Example


```nolang
{
   "targetId":”07rS60000004CAUIA2",
   “name”:”Goal Assignment Action Demo”,
   "excludedItems":{
      "records":[
         “0PJS60000004CA1OAM”
      ]
   },
   "updateableItems":{
      "tasks":{
         "records":[
            {
               "id":"BSHS60000004CA1OQA",
               "subject":"Onboarding Mandatory Training",
               "dueDate":"30-01-2022",
               "status":"Completed",
               "priority":"High",
               "comment":"Mandatory trainings for the new hires",
               "assignedTo":"0YwS60000004IByKAM"
            }
         ]
      }
   },
   "adhocItems":{
      "tasks":{
         "records":[
            {
               "subject":"Salesforce Platform Basics Training",
               "dueDate":"20-02-2023",
               "status":"In Progress",
               "priority":"Normal",
               "comment":"Learn the Salesforce Platform basics",
               "assignedTo":"0BsS60000004IByRAM",
               "isRequired":"False"
            }
         ]
      }
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`adhocItems`|[Action Plan Item Tasks Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-action-plan-item-tasks-input.md)|Details of the action plan items to be created.<br/>Note: Applicable only when the `shouldAllowOverride` is set to true.|Optional|57.0|
|`excludedItems`|String[]|IDs of the action plan items to be removed.<br/>Note: Applicable only when the `shouldAllowOverride` is set to true.|Optional|57.0|
|`name`|String|Name of the action plan.|Required|57.0|
|`targetId`|String|Target ID of the action plan.|Required|57.0|
|`updateableItems`|[Action Plan Item Tasks Input](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-requests-action-plan-item-tasks-input.md)|Action plan items to be updated.<br/>Note: Applicable only when the `shouldAllowOverride` is set to true.|Optional|57.0|

