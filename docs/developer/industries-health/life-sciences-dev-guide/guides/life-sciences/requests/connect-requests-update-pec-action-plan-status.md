---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 839542d17b3639b9d6d7b80cfa41966148500c814232b49511f9b44b0fd131a5
title: Provider Engagement Action Plan Status Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-update-pec-action-plan-status.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-update-pec-action-plan-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f025c1845592a7fc1a0fa720c94932250ade3f0b6e2e07e3f18b055943ae8fb2
products:
  - Life Sciences
---

# Provider Engagement Action Plan Status Input

Input representation for updating the status of a Provider Engagement Compliance action plan.

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`actionPlan​Id`|String|The ID of the action plan to update.|Required|
|`dateTime`|Datetime|The date and time for the status change.|Required|
|`startedBy​Type`|String|The type of user who started the action plan, such as a sales representative.|Optional|
|`status`|String|The new status value for the action plan.|Required|

## Example


```nolang
{
        "actionPlanId": "07rxx0000004EFgAAM",
        "status": "In Progress",
        "dateTime": "2026-04-08T10:29:59.007Z",
        "startedByType": "Sales Representative"
        }
```

