---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9de6570b627b52f328d33165ee460f624b9220cf8255365070949d7d208ef2d3
title: Visits (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/retail-api/resources/connect-resources-create-visit.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-create-visit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3024a5e265a876d4eb45bd919fdeda87e8a03cd84da57cdf7cbc69fab9be745
products:
  - Life Sciences
---

# Visits (POST)

Create visits for sales representatives. For example, for a medical device visit, a sales representative visits the surgeon or a hospital location.

## Resource


```nolang
/connect/general-visit/visits
```

## Resource Example

Replace `{yourInstance.salesforce.com}` with the My Domain host of your Salesforce org, and replace `{XX.X}` with the API version.


```nolang
https://{yourInstance.salesforce.com}/services/data/v{XX.X}/connect/general-visit/visits
```

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### Root XML tag

`<CreateVisitInput>`

### JSON Example


```nolang
{
"visitType": "08qSG00000017VhYAI",
"place": "131SG0000006yazYAA",
"plannedVisitStartTime": "2023-12-28T09:07:21.205-07:00",
"status": "Planned",
"account": "001SG00000Cq7T8YAJ",
"visitor": [
{
"user": "005SG000003Z0p9YAC",
"primary": true
}
],
"productRequired": [
{
"productId": "01tSG000000KOxRYAW",
"quantity": 1
}
]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`account`|String|ID of the account that is associated with a visit.|Required|55.0|
|`actionPlanTemplate`|[Action Plan Template Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-action-plan-template-input.md)|Represents the details of an action plan template. Action plan templates define the sets of tasks that your sales reps perform during visits.|Optional|55.0|
|`context`|String|Purpose of the visit, such as claim or work type.|Optional|55.0|
|`place`|String|Indicates the place that sales representatives visit.|Required|55.0|
|`plannedVisitEndTime`|String|Date and time when the visit is expected to end.|Optional|55.0|
|`plannedVisitStartTime`|String|Date and time when the visit is expected to start.|Required|55.0|
|`productRequired`|[Product Required Attributes Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-product-required-attribute.md)[]|Represents the products required for the visit.|Required|55.0|
|`status`|String|Indicates the status of the visit.<br/>Valid values are:<br/><ul><li>`Abondoned`</li><li>`Completed`</li><li>`InProgress`</li><li>`Planned`</li></ul>|Optional|55.0|
|`statusRemarks`|String|Additional remarks or comments provided by the sales representatives.|Optional|55.0|
|`visitPriority`|String|Priority of the visit.<br/>Valid values are:<br/><ul><li>`High`</li><li>`Low`</li><li>`Medium`</li></ul>|Optional|55.0|
|`visitType`|String|ID of the visit type. This field is a lookup to the [Worktype](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_worktype.htm) object.|Optional|55.0|
|`visitedParty`|[Visited Party Attributes Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-visited-party-attribute.md)[]|Represents the contacts from the customer organization who are being visited.|Optional|55.0|
|`visitor`|[Visitor Attributes Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/requests/connect-requests-visitor-attribute.md)[]|Represents the service resources from the organization who are executing the visit.|Required|55.0|

## Response Body for POST

[Create Visit Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-create-visit-output.md)

