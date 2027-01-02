---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08638b36acb831dd24d137947d46b7e8b4898d7a3d66ccdaef64a6341be287aa
title: Get Slots Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/actions-obj-get-slots.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/actions-obj-get-slots.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffc30506cb33cbebee4fbd11bb8b74d6f052e0c7667e5876e2670d1b2a3f6604
products:
  - Health
---

# Get Slots Action

Retrieve available appointment slots for one or more resources.

This action is available in API version 65.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/connect/health/appointment-management/slots`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`appointmentTypes`|Array|Types of appointments to search such as _Follow-up_. Required, if none of the following are provided:<ul><li>`workTypeId`</li><li>`serviceTypes`</li><li>`serviceCategories`.</li></ul>|
|`channelId`|String|ID of the engagement channel associated with the appointment. Required, if an engagement channel is configured for a Work Type.|
|`endDate`|String|End date and time for the slot search range.|
|`resources`|Array|Array of resource objects to find slots for.|
|`serviceCategories`|Array|Category of service to find slots for. Required, if none of the following are provided: <ul><li>`workTypeId`</li><li>`serviceTypes`</li><li>`appointmentTypes`.</li></ul>|
|`serviceTypes`|Array|Services types to find slots for. Required, if none of the following: <ul><li>`workTypeId`</li><li>`serviceCategories`</li><li>`appointmentTypes`.</li></ul>|
|`sourceSystem`|String|Description of the external system defined in Salesforce, such as _cerner_. Required, if `workTypeId` is not provided.|
|`startDate`|String|Required.<br/>Start date and time for the slot search range.|
|`workTypeId`|String|ID of the Work Type associated with the desired appointment. Required, if none of the following are provided:<ul><li>`serviceTypes`</li><li>`serviceCategories`</li><li>`appointmentTypes`.</li></ul>|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`resourceSlotDetails`|Array|List of resources and their corresponding available slots.|

## Example

**POST**

This sample request is for the Get Slots action.


```nolang
{
    "inputs": [
        {
            "startDate": "2025-07-14T00:12:00.7912",
            "endDate": "2025-07-15T06:59:59.000Z",
            "channelId": "0eFxx000000Mexx2AK",
            "workTypeId": "08qxx0000009cxxYAA",
            "sourceSystem": "Salesforce",
            "resources": [
                {
                    "resourceId": "0bSxx0000004pxx2AA",
                    "serviceTerritoryId": "0Hhxx000000Efxx0AK",
                    "serviceResourceId": "0Hnxx000000DAxx0AG",
                    "resourceType": "Provider",
                    "assetCategory": ""
                }
            ],
            "appointmentTypes": [],
            "serviceCategories": [],
            "serviceTypes": []
        }
    ]
}

```

This sample response is for the Get Slots action.


```nolang
[
    {
        "resourceSlotDetails": [
            {
                "resourceId": "0bSxx0000004pxx2AA",
                "availableSlots": [
                    {
                        "slotId": "slot-xyz-1",
                        "slotStartDate": "2025-07-14T11:00:00.000Z",
                        "slotEndDate": "2025-07-14T11:30:00.000Z",
                        "sourceSystem": "Salesforce"
                    },
                    {
                        "slotId": "slot-xyz-2",
                        "slotStartDate": "2025-07-14T14:30:00.000Z",
                        "slotEndDate": "2025-07-14T15:00:00.000Z",
                        "sourceSystem": "Salesforce"
                    }
                ]
            }
        ]
    }
]

```

