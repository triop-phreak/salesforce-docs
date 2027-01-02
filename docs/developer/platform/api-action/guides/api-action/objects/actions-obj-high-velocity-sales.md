---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e68633d88a3c2be31616bbad31d9aa2bd430b6173246addb4c470eeefae2a04e
title: Sales Engagement Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-high-velocity-sales.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-high-velocity-sales.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ff8490e019805683ed6abbe11899f15852214de49ac2e6ae3442c1e53d76c70
products:
  - Salesforce Platform
---

# Sales Engagement Actions

Manage your Sales Engagement cadences using invocable actions.

Sales Engagement must be set up in your org. The user must have permissions to use cadences.

## Supported REST HTTP Methods

**URIs:**

-   [Assign Target To Cadence](#assign-target-to-cadence): `/services/data/vXX.X/actions/standard/assignTargetToSalesCadence`
-   [Remove Target From Cadence](#remove-target-from-cadence): `/services/data/vXX.X/actions/standard/removeTargetFromSalesCadence`
-   [Pause Cadence Tracker](#pause-cadence-tracker): `/services/data/vXX.X/actions/standard/pauseSalesCadenceTracker`
-   [Resume Cadence Tracker](#resume-cadence-tracker): `/services/data/vXX.X/actions/standard/resumeSalesCadenceTracker`
-   [Change Cadence Target Assignee](#change-cadence-target-assignee): `/services/data/vXX.X/actions/standard/changeSalesCadenceTargetAssignee`
-   [Modify Cadence Tracker Attributes](#modify-cadence-tracker-attributes): `/services/data/vXX.X/actions/standard/modifyCadenceTrackerAttributes`
-   [Send Cadence Event](#send-cadence-event): `/services/data/vXX.X/actions/standard/sendSalesCadenceEvent`
-   [Select Template For Cadence Step Tracker](#select-template-for-cadence-step-tracker): `/services/data/vXX.X/actions/standard/selectTemplateForSalesCadenceStepTracker`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

**Other Information:** [Error Response Types](#error-response-types)

## Assign Target to Cadence

Available in API version 45.0.

URI: `/services/data/vXX.X/actions/standard/assignTargetToSalesCadence`

|Input|Type|Description|
|-----|----|-----------|
|`salesCadenceNameOrId`|string|Required. The name or ID of the cadence.|
|`startStepNameOrId`|string|The name or ID of the cadence step where the target starts in the cadence.|
|`targetId`|ID|Required. The ID of the contact, a lead, or person account to add to the cadence.|
|`userId`|ID|The ID of the user designated as the target assignee. The target assignee is the sales rep who performs the cadence steps for the target.|
|`relatedToId`|ID|The ID of the target's related opportunity or invoice. This field is only available when Relate Opportunities to Cadences or Use Cadences for Collections is turned on in Sales Engagement Setup.|

**Sample Input**

The following code sample adds a target to a cadence:

```apex
{
  "inputs" : [ {
    "salesCadenceNameOrId" : "77Cxx0000004CXEEA2",
    "targetId" : "00Qxx000002TRI2EAO"
    }] 
}
```

## Remove Target from Cadence

Available in API version 45.0.

URI: `/services/data/vXX.X/actions/standard/removeTargetFromSalesCadence`

|Input|Type|Description|
|-----|----|-----------|
|`targetId`|ID|Required if `actionCadenceTrackerId` is null. The ID of the contact, a lead, or person account to remove from the cadence.|
|`actionCadenceTrackerId`|ID|Required if `targetId` is null. The ID of the action cadence tracker to remove from the cadence.|
|`completionReasonCode`|string|Required. The completion reason code indicates how the target competed the cadence. The only valid value is `ManuallyRemoved`.|
|`completionDisposition`|string|The disposition of the completed cadence tracker. Valid values are: `Success`, `Customer Engaged`, `Customer Connected`, `Contact Later`, `No Response`, `Not Interested`, `Disqualified`, `Bad Data`, or `Duplicate`.|
|`relatedToId`|ID|The ID of the target's related opportunity or invoice. This field is only available when Relate Opportunities to Cadences or Use Cadences for Collections is turned on in Sales Engagement Setup.|
|`relatedToAttributionType`|string|The attribution type of the target's related opportunity or invoice. This field is only available when Relate Opportunities to Cadences or Use Cadences for Collections is turned on in Sales Engagement Setup. Valid values are: `Activation` (valid for both opportunities and invoices), `Maturation` (valid for opportunities), or `Collected` (valid for invoices).|
|`shouldApplyUserContext`|boolean|Indicates whether to remove only action cadence trackers owned by the running user (`true`) or not (`false`).|

**Sample Input**

The following code sample removes a target from a cadence:

```apex
{
  "inputs" : [ {
    "completionReasonCode" : "ManuallyRemoved",
    "targetId" : "00Qxx000002TRI2EAO"
    }]
}
```

## Pause Cadence Tracker

Pause a target in its cadence. Available in API version 50.0.

URI: `/services/data/vXX.X/actions/standard/pauseSalesCadenceTracker`

|Input|Type|Description|
|-----|----|-----------|
|`targetId`|ID|Required. The ID of the contact, a lead, or person account to pause.|
|`resumeTime`|String|Optional. The scheduled end time for the pause.|

**Sample Input**

The following code sample pauses a target in its cadence:

```apex
{
  "inputs" : [ {
    "targetId" : "00Qxx000002TRI2EAO", "resumeTime" : "2021-06-15T05:30:00:521917Z"
    }]
}
```

## Resume Cadence Tracker

Resume a target in its cadence. Available in API version 50.0.

URI: `/services/data/vXX.X/actions/standard/resumeSalesCadenceTracker`

|Input|Type|Description|
|-----|----|-----------|
|`targetId`|ID|Required. The ID of the contact, a lead, or person account to pause.|

**Sample Input**

The following code sample resumes a target in its cadence:

```apex
{
  "inputs" : [ {
    "targetId" : "00Qxx000002TRI2EAO"
    }]
}
```

## Change Cadence Target Assignee

Available in API version 50.0.

URI: `/services/data/vXX.X/actions/standard/changeSalesCadenceTargetAssignee`

|Input|Type|Description|
|-----|----|-----------|
|`targetId`|ID|Required. The ID of the contact, a lead, or person account to pause.|
|`userId`|ID|The ID of the user designated as the target assignee. The target assignee is the sales rep who performs the cadence steps for the target.|

**Sample Input**

The following code changes a target's assignee:

```apex
{
  "inputs" : [ {
    "targetId" : "00Qxx000002TRI2EAO",
    "userId" : "005R0000000eg3zIAA",
    }] 
}
```

## Modify Cadence Tracker Attributes

Available in API version 51.0.

URI: `/services/data/vXX.X/actions/standard/modifyCadenceTrackerAttributes`

|Input|Type|Description|
|-----|----|-----------|
|`actionCadenceTrackerId`|ID|Required. The ID of the cadence tracker to modify.|
|`completionDisposition`|string|The disposition of the completed cadence tracker. Valid values are: `Success`, `Customer Engaged`, `Customer Connected`, `Contact Later`, `No Response`, `Not Interested`, `Disqualified`, `Bad Data`, or `Duplicate`.|
|`relatedToId`|ID|The ID of the target's related opportunity or invoice. This field is only available when Relate Opportunities to Cadences or Use Cadences for Collections is turned on in Sales Engagement Setup.|
|`relatedToAttributionType`|string|The attribution type of the target's related opportunity or invoice. This field is only available when Relate Opportunities to Cadences or Use Cadences for Collections is turned on in Sales Engagement Setup. Valid values are: `Activation` (valid for both opportunities and invoices), `Maturation` (valid for opportunities), or `Collected` (valid for invoices).|

**Sample Input**

The following code modifies a cadence tracker with a Completion Disposition of "Customer Engaged", a related opportunity, and an Attribution Type of "Activation":

```apex
{
  "inputs" : [ {
    "actionCadenceTrackerId" : "0qBR00000005CXvMAM",
    "completionDisposition" : "Customer Engaged",
    "relatedToId" : "006R0000003DNpJIAW",
    "relatedToAttributionType" : "Activation"
    }] 
}
```

## Send Cadence Event

Available in API version 52.0.

Send an event to a cadence, such as skipping or manually completing a step.

URI: `/services/data/vXX.X/actions/standard/sendSalesCadenceEvent`

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|ID|Required. The ID of the cadence step tracker to send the event to.|
|`eventType`|string|Required. The type of event to send. Valid values are: `Skip` or `ManualComplete`.|

**Sample Input**

The following code sends a Manual Complete event to a cadence step tracker:

```apex
{
  "inputs" : [ {
    "recordId" : "8HFR00000005WyqOAE",
    "eventType" : "Manual Complete"
    }] 
}
```

## Select Template for Cadence Step Tracker

Retrieve the email template or call script from a cadence step or cadence step variant (if variant testing) to be used while executing a step for a particular target. Available in API version 53.0.

URI: `/services/data/vXX.X/actions/standard/selectTemplateForSalesCadenceStepTracker`

|Input|Type|Description|
|-----|----|-----------|
|`stepTrackerId`|ID|Required. The ID of the cadence step tracker.|

|Output|Type|Description|
|------|----|-----------|
|`output`|JSON|The email template or call script ID and its related split percentage.|
|`error`|string|The error message returned when the action fails.|

**Sample Input**

The following code retrieves the email template or call script for two cadence steps:

```apex
{"inputs": [ {
        "stepTrackerId" : "8HFR00000006LE8OAM"
    },
    {
        "stepTrackerId" : "8HFR00000006LEDOA2"
    }]
}
```

**Sample Output**

The following code sample illustrates a response after one success and one failure.

```apex
[ {
  "actionName" : "selectTemplateForSalesCadenceStepTracker",
  "errors" : null,
  "isSuccess" : true,
  "outputValues" : {
    "output" : {
      "SplitPercentage" : 10.0,
      "TemplateId" : "00XR0000000UOtZMAW"
    }
  }
}, {
  "actionName" : "selectTemplateForSalesCadenceStepTracker",
  "errors" : [ {
    "statusCode" : "UNKNOWN_EXCEPTION",
    "message" : "No template was found.",
    "fields" : [ ]
  } ],
  "isSuccess" : false,
  "outputValues" : {
    "error" : "No template was found."
  }
} ]
```

## Error Response Types

Sales Engagement actions can respond with success or errors.

If any type of error occurs with an action, the `isSuccess` field is `false`.

This example illustrates a success response for the Assign Target To Cadence action.

```apex
[ {
         "actionName" : "assignTargetToSalesCadence",
         "isSuccess" : true
         } ]
```

This example illustrates an error caused by sending invalid input values to the Assign Target To Cadence action.

```apex
[ {
         "actionName" : "assignTargetToSalesCadence",
         "errors" : [ {
         "statusCode" : "UNKNOWN_EXCEPTION",
         "message" : "The object needs to be a valid cadence entity.",
         "fields" : [ ]
         } ],
         "isSuccess" : false,
         "outputValues" : {
         "error" : "The object needs to be a valid cadence entity."
         }
         } ]
```

