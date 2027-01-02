---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 526a81946f41e46d2544b87b4c6a342e9df74448dedce7aa08c6e5e7e2bef1d2
title: Work Plan and Work Step Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-workplan.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-workplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24a1d2c15362ebcbfa134f4fe84b3272d5f0305f057eb948e198881d866c69ef
products:
  - Salesforce Platform
---

# Work Plan and Work Step Actions

Manage work plans and work steps using actions.

For more information about Field Service, see the [Field Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/).

These actions are available in API version 52.0 and later. They require Field Service to be enabled.

**Add Work Plans Limits:** You can generate work plans linked to work orders via the `addWorkPlans` flow, but, by default, users can only generate 100 work plans per work order.

## Supported REST HTTP Methods

**URIs:**

-   [Add work plans](#add-work-plans): `/services/data/vXX.X/actions/standard/addWorkPlans`
-   [Add work steps](#add-work-steps): `/services/data/vXX.X/actions/standard/addWorkSteps`
-   [Generate work plans](#generate-work-plans): `/services/data/vXX.X/actions/standard/generateWorkPlans`
-   [Delete work plans](#delete-work-plans): `/services/data/vXX.X/actions/standard/deleteWorkPlans`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Add Work Plans

URI: `/services/data/vXX.X/actions/standard/addWorkPlans`

This action creates work plan records from the work plan library.

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|string|Required. The ID of the work order or work order line item to add the work plans to.|
|`workPlanTemplateIdList`|array of strings|Required. The IDs of the work plan templates used to instantiate the work plans.|

|Output|Type|Description|
|------|----|-----------|
|`recordId`|string|The ID of the work order or work order line item.|
|`workPlanIdList`|array of strings|The list of work plan IDs.|

**Sample Input**

The following code sample adds work plans:

```apex
{
    "inputs" : [ {
        "recordId" : "0WOxx00000007j3",
        "workPlanTemplateIdList" : ["7Iyxx0000004LSS", "7Iyxx0000004LTT"]
    }]
}
```

**Sample Output**

The following code sample illustrates a response after a successful request.

```apex
[ {
    "actionName" : "addWorkPlans",
    "errors" : null,
    "isSuccess" : true,
    "outputValues" : {
        "recordId" : "0WOxx00000007j3",
        "workPlanIdList" : ["0gqxx0000000Adh", "0gqxx0000000Adi"]
    }
} ]
```

## Add Work Steps

URI: `/services/data/vXX.X/actions/standard/addWorkSteps`

This action creates work step records from the work plan library.

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|string|Required. The ID of the work plan to add the work steps to.|
|`workStepTemplateIdList`|array of strings|Required. The IDs of the work step templates used to instantiate the work steps.|

|Output|Type|Description|
|------|----|-----------|
|`recordId`|string|The ID of the work order or work order line item.|
|`workStepIdList`|array of strings|The list of work step IDs.|
| | | |

**Sample Input**

The following code sample adds work steps:

```apex
{
    "inputs" : [ {
        "recordId" : "0gqRM0000004DxoYAE",
        "workStepTemplateIdList" : ["4L0xx0000004FJoCAM", "4L0xx0000004FJoNAC"]
    }]
}
```

**Sample Output**

The following code sample illustrates a response after a successful request.

```apex
[ {
    "actionName" : "addWorkSteps",
    "errors" : null,
    "isSuccess" : true,
    "outputValues" : {
       "recordId" : "0gqRM0000004DxoYAE",
       "workstepIdList" : ["0hFxx00000007uLEAQ", "0hFxx00000007uRAUW"]
    }
} ]
```

## Generate Work Plans

URI: `/services/data/vXX.X/actions/standard/generateWorkPlans`

This action generates work plans based off rules defined in the work plan library.

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|string|Required. The ID of the work order or work order line item to generate work plans for.|

|Output|Type|Description|
|------|----|-----------|
|`recordId`|string|The ID of the work order or work order line item.|
|`workPlanIdList`|array of strings|The list of work plan IDs.|

**Sample Input**

The following code sample generates a work plan:

```apex
{
    "inputs" : [ {
        "recordId" : "0WOxx00000007j3"
    }]
}
```

**Sample Output**

The following code sample illustrates a response after a successful request.

```apex
[ {
    "actionName" : "generateWorkPlans",
    "errors" : null,
    "isSuccess" : true,
    "outputValues" : {
        "recordId" : "0WOxx00000007j3",
        "workPlanIdList" : ["0gqxx0000000Adh", "0gqxx0000000Adi"]
    }
} ]
```

## Delete Work Plans

**URI:** `/services/data/vXX.X/actions/standard/deleteWorkPlans`

This action deletes all the work plans (and its child work steps) associated with a WorkOrder or WorkOrderLineItem.

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|string|Required. The ID of the work order or work order line item.|

|Output|Type|Description|
|------|----|-----------|
|`recordId`|string|The ID of the work order or work order line item.|
|`workPlanIdList`|array of strings|The ID list for the work plans that were deleted.|

**Sample Input**

The following code deletes a work plan:

```apex
{
    "inputs" : [ {
        "recordId" : "OWOxxxxxxxxxxxx"
    }]
}
```

**Sample Output**

The following code sample illustrates a response after a successful request.

```apex
[ {
    "actionName" : "deleteWorkPlans", 
    "errors" : null, 
    "isSuccess" : true, 
    "outputValues" : { 
        "recordId" : "0WORM000000621X", 
        "workPlanIdList" : [ "0gqRM0000004CRS" ]
     } 
} ]
```

