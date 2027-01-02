---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26b3a68a60e8a8b67ef2713ff58de78e62fd3ad9771849644d3377064f0848c2
title: Preview Recurring Home Visits Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-preview-recurring-home-visits.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-preview-recurring-home-visits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4a71a210bd1a8d9c959586c393bcf1c2b799febfa3bdd07202987f58c2723a9
products:
  - Health
---

# Preview Recurring Home Visits Action

Calculates a preview count of appointments for a set of proposed recurring home visits without scheduling them. You must have Home Health enabled to use this action.

The action calculates `appointmentsCount` from the recurrence dates and time slots in the request. It does not create records or check that scheduling will succeed. The count is a preview based on the supplied recurrence and time-slot configuration. Actual record creation can differ if scheduling fails or the configuration changes. Scheduling can fail to create a visit, or it can create multiple service appointments for one slot when more than one work type is configured. Call this action to review the count before you schedule the visits.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/previewRecurringHomeVisits`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recurringVisitSchedulingInput`|Apex|Optional.<br/>An Apex [`healthcloudext.RecurringVisitSchedulingInput`](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-reference/ns-healthcloudext/recurringvisitschedulinginput/apex-class-healthcloudext-recurringvisitschedulinginput.md) record that contains the visit series, work types, time slots, and address. Use the same request that you send to the Agent Schedule Recurring Home Visits action. `visitWorkTypes` can include up to five work types. When this input is omitted, the action succeeds, `appointmentsCount` is 0, `workTypeConfigs` is empty, and `isDurationAuthEnabled` reports whether duration-based authorization is enabled for the org.|
|`timeZoneId`|String|Optional.<br/>The IANA time zone identifier used to interpret appointment time slots, for example `America/Los_Angeles`. If this input is omitted, the action uses the running user's time zone.|
|`clinicalServiceRequestId`|String|Optional.<br/>The ID of the clinical service request whose scheduled visits are counted. When this input is set, each returned work type includes the total minutes of existing service appointments for that work type that aren't canceled. When this input is omitted, that value is zero for every work type.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`appointmentsCount`|Integer|The number of appointments calculated from the recurrence dates and time slots. The value is 0 when `recurringVisitSchedulingInput` is omitted. This count is a preview based on the supplied recurrence and time-slot configuration. Actual record creation can differ if scheduling fails or the configuration changes.|
|`workTypeConfigs`|VisitWorkType[]|The work type configurations the preview produces, one for each distinct work type. The list contains up to five entries, and it is empty when `recurringVisitSchedulingInput` is omitted. Each entry includes the work type, the duration of each appointment in minutes, the total duration for that work type, and the minutes already scheduled for that work type. See [Work Type Configs](#work-type-configs).|
|`isSuccess`|Boolean|Indicates whether the preview calculation completed (`true`) or not (`false`).|
|`errorMessage`|String|The error returned when the preview calculation doesn't complete.|
|`isDurationAuthEnabled`|Boolean|Indicates whether duration-based authorization is enabled for the org (`true`) or not (`false`).|

## Work Type Configs

Each `workTypeConfigs` entry is a [`healthcloudext.VisitWorkType`](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-reference/ns-healthcloudext/visitworktype/apex-class-healthcloudext-visitworktype.md). The preview populates only these fields. `skillIds`, `workPlanTemplateIds`, `additionalVisitInstructions`, and `preferredResources` are null.

|Field|Type|Description|
|-----|----|-----------|
|`workTypeId`|String|The ID of the work type that this entry describes.|
|`duration`|Integer|The duration of each appointment for this work type, in minutes.|
|`totalDurationMinutes`|Integer|The total duration for this work type, in minutes. The value is `duration` multiplied by the number of appointments that use this work type.|
|`alreadyScheduledDurationMinutes`|Integer|The total minutes of existing service appointments for this work type that aren't canceled, under the clinical service request in `clinicalServiceRequestId`. The value is zero when `clinicalServiceRequestId` is omitted.|

## Example

**POST**

This sample request previews one weekly series for a clinical service request.


```nolang
{
    "inputs": [
        {
            "timeZoneId": "America/Los_Angeles",
            "clinicalServiceRequestId": "0jyxx0000000001AAA",
            "recurringVisitSchedulingInput": {
                "schedulingPolicyId": "0VRxx0000000001GAA",
                "serviceTerritoryId": "0Hhxx0000004D01CAE",
                "visitAddress": {
                    "street": "123 Market St",
                    "city": "San Francisco",
                    "state": "CA",
                    "postalCode": "94105",
                    "country": "USA"
                },
                "visitWorkTypes": [
                    {
                        "workTypeId": "08qxx0000004C92EAE",
                        "duration": 60
                    }
                ],
                "visitRecurrenceDetails": [
                    {
                        "recurrenceOrder": 1,
                        "startDate": "2026-11-02",
                        "rrule": "FREQ=WEEKLY;INTERVAL=1;BYDAY=MO,WE,FR;COUNT=6",
                        "visitTimeSlots": [
                            {
                                "slotOrder": 0,
                                "slotStartTime": "09:00:00",
                                "slotEndTime": "10:00:00"
                            }
                        ]
                    }
                ]
            }
        }
    ]
}
```

This sample response is for a successful call.


```nolang
[
    {
        "actionName": "previewRecurringHomeVisits",
        "errors": null,
        "isSuccess": true,
        "outputValues": {
            "isSuccess": true,
            "errorMessage": null,
            "appointmentsCount": 6,
            "isDurationAuthEnabled": true,
            "workTypeConfigs": [
                {
                    "workTypeId": "08qxx0000004C92EAE",
                    "duration": 60,
                    "totalDurationMinutes": 360,
                    "alreadyScheduledDurationMinutes": 120
                }
            ]
        }
    }
]
```
