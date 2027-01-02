---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6df866a0bfbce2a50e00aa3b53eb63ad506e856bd29dc092749c4ccd797cded6
title: Schedule Home Visits Manually Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-schedule-home-visits-manually.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-schedule-home-visits-manually.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9ce85537df99f24ed5f00d69ebbae39763722292140d5aedf45c43d9a1d942e
products:
  - Health
---

# Schedule Home Visits Manually Action

Create start of care or recurring home visits and assign care resources that are manually selected by the scheduler to the visits.

This action is available in API version 61.0 and later.

## Special Access Rules

Schedule Home Visits Manually action is available in Enterprise and Unlimited Editions with Health Cloud enabled with the Home Health setting.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/scheduleHomeVisitsManually`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`accountId`|String|Required<br/>Personal account ID of the patient for whom the visit is to be scheduled. For each API call, you can send only one account ID in the payload.|
|`clinicalServiceRequestId`|String|Required<br/>ID of the clinical service request record that's associated with the home visits to be scheduled.|
|`firstVisitEndDateTime`|Datetime|Date and time when the first recurring home visit ends.|
|`firstVisitStartDateTime`|Datetime|Required<br/>Date and time when the first recurring home visit starts.|
|`operatingHoursId`|String|ID of the operating hours record that specifies the time slots to schedule the home visit.|
|`recurringDaysList`|String|Comma-delimited list of days to schedule recurring home visits. For example, `Monday`, `Thursday`, and `Saturday`. If `recurrenceFrequencyType` is set to `Weekly`, `recurringDaysList` is required.|
|`recurrenceFrequencyType`|String|Type of recurring home visits. If `Weekly` is specified, `recurringDaysList` is required. Valid values are:<br/> <ul><li>`Daily`</li><li>`Weekly`</li></ul>|
|`resourceDetails`|Apex defined|Required<br/>Collection of Apex `heathcloudext__ResourceDetails` records containing resources and schedule intervals for the visit.|
|`schedulingPolicyId`|String|Required<br/>ID of the home health scheduling policy that's used to identify care resources available for the home visits.|
|`serviceTerritoryId`|String|Required<br/>ID of the service territory record that contains the care resources to be assigned to the visits. Available in API version 66.0 and later.|
|`skillIds`|String|Collection of up to 20 record IDs of skills required for the home visits.|
|`visitsRequired`|Integer|Number of recurring home visits to be scheduled.|
|`visitSourceId`|String|The ID of the reference record to use as a source to schedule the home visit. Available in API version 64 and later.|
|`visitType`|String|Required<br/>Type of home visit to be scheduled. Valid values are:<br/><ul><li>`Start of Care`</li><li>`Recurring`</li></ul>|
|`workPlanTemplateIds`|String|Collection of IDs of work plan template records that are assigned to the service appointment and specify the care instructions to be followed during the home visit. Available in API version 66.0 and later.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`careServiceVisitPlanId`|String|ID of the care service visit plan record that’s associated with the service request for recurring home visits.|
|`careServiceVisitId`|String|ID of the care service visit record that’s associated with the service request to start a care home visit.|

## Example

**POST**

This sample request is for the Schedule Home Visits Manually action when `visitType` is `Start of Care`.


```nolang
{
    "inputs": [
        {
            "accountId": "001xx000003GYv7AAG",
            "visitType": "StartOfCare",
            "schedulingPolicyId": "a0cxx000000fzXpAAI",
            "clinicalServiceRequestId": "0jyxx0000000001AAA",
            "serviceTerritoryId": "0Hhxx0000004C93CAE",
            "firstVisitStartDateTime": "2026-02-18T05:30:00Z",
            "firstVisitEndDateTime": "2026-02-18T07:35:00Z",
            "visitsRequired": 1,
            "skillIds": [
              "0C5SG0000003O930AE"
            ],
            "resourceDetails": [
                
  
  {
    "sequence": 1,
    "scheduleStart": "2026-02-18T05:30:00Z",
    "scheduleEnd": "2026-02-18T06:30:00Z",
    "resourceId": "0Hnxx0000004C92CAE"
  }

      ]
        }
    ]
}
```

This sample request is for the Schedule Home Visits Manually action when `visitType` is `Recurring`.


```nolang
{
  "inputs": [
    {
      "accountId": "001xx000003GYv7AAG",
      "visitType": "Recurring",
      "schedulingPolicyId": "a0cxx000000fzXpAAI",
      "clinicalServiceRequestId": "0jyxx0000000001AAA",
      "recurrenceFrequencyType": "Weekly",
      "recurringDaysList": [
        "Monday",
        "Tuesday"
      ],
      "operatingHoursId": "0OHxx0000004C93GAE__USER",
      "serviceTerritoryId": "0Hhxx0000004C93CAE",
      "firstVisitStartDateTime": "2026-02-23T05:30:00Z",
      "firstVisitEndDateTime": "2026-02-23T07:35:00Z",
      "visitsRequired": 2,
      "skillIds": ["0C5SG0000003O930AE"],
      "resourceDetails": [
        {
          "sequence": 1,
          "scheduleStart": "2026-02-23T05:30:00Z",
          "scheduleEnd": "2026-02-23T06:30:00Z",
          "resourceId": "0Hnxx0000004C92CAE"
        },
        {
          "sequence": 2,
          "scheduleStart": "2026-02-24T05:30:00Z",
          "scheduleEnd": "2026-02-24T06:30:00Z",
          "resourceId": "0Hnxx0000004C92CAE"
        }
      ]
    }
  ]
}

```

This sample response is for the Schedule Home Visits Manually action when `visitType` is `Start of Care`.


```nolang

[ {"careServiceVisitId":"0oxxx00000000WHAAY"} ]
```

This sample response is for the Schedule Home Visits Manually action when `visitType` is `Recurring`.


```nolang

[ {"careServiceVisitPlanId":"0qExx0000000001EAA"} ]
```

