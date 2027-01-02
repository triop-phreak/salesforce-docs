---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 833fdecf1651a3b372c8a329f74bb91d52447788327e7b10f39c73db5609e888
title: Get Slots Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-get-slots.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-get-slots.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eed8bbe180be7e4c736e604113508b9ecf30c58c3a73173e60080349d9c99995
products:
  - Health
---

# Get Slots Output

Output representation for getting appointment slots.

## JSON Example


```nolang
{
  "resourceSlotDetails": [
    {
      "availableSlots": [
        {
          "slotEndDate": "2025-09-20T00:45:00Z",
          "slotId": "ce5b28b6-5b84-4aa8-bd29-2b25ed2dc85a",
          "slotStartDate": "2025-09-20T00:15:00Z",
          "sourceSystem": null
        },
        {
          "slotEndDate": "2025-09-20T01:00:00Z",
          "slotId": "bebb47c9-217d-4d6d-a4f4-2788cd711242",
          "slotStartDate": "2025-09-20T00:30:00Z",
          "sourceSystem": null
        }
      ],
      "resourceId": "0bSxx000000000xxAQ"
    }
  ]
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available version|
|-------------|----|-----------|------------------------|-----------------|
|`availableSlots`|Array|Array of available slots for the resource.|Small, 65.0|65.0|
|`resourceId`|String|ID of the resource.|Small, 65.0|65.0|
|`resourceSlots`|Array|Array of resources and their associated available slots.|Small, 65.0|65.0|
|`slotEndDate`|String|End date and time of the slot.|Small, 65.0|65.0|
|`slotId`|String|ID of the slot.|Small, 65.0|65.0|
|`slotStartDate`|String|Start date and time of the slot.|Small, 65.0|65.0|
|`sourceSystem`|String|Source system of the slot.|Small, 65.0|65.0|

