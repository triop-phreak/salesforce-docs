---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f818a88ab66fca5ce5059bf0d3c07ae7529af3ac8718e23991e4aac1272e86f5
title: Get Appointment Slots Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-actions-get-appointment-slots.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-get-appointment-slots.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d2dcc600c06d26480c3916ef683d7707443b50f9cd5b2afa2271fe832ab4e5e
products:
  - Health
---

# Get Appointment Slots Action

Get available appointment slots for healthcare providers or assets based on specified criteria. Calls the Get Appointment Slots Connect API.

This action is available in API version 68.0 and later.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/getAppointmentSlots`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`appointmentTypes`|Array|Types of appointments available for selection.|
|`assetCategory`|String|Category of the asset. Used only when the resource type is `Asset`.|
|`channelId`|String|Required<br/>ID of the engagement channel.|
|`endDate`|String|Required<br/>Ending date and time for the slot search in ISO 8601 format. Must be after the start date.|
|`resourceId`|ID|Required<br/>ID of the healthcare provider or asset for the appointment search.|
|`resourceType`|String|Required<br/>Type of resource, such as `Provider` or `Asset`. The default value is `Provider`.|
|`serviceCategories`|Array|Service categories associated with the appointment.|
|`serviceResourceId`|ID|ID of the service resource associated with the appointment.|
|`serviceTerritoryId`|ID|ID of the location, such as the service territory for a provider or the account for an asset.|
|`serviceTypes`|Array|Service types associated with the appointment.|
|`sourceSystem`|String|Source system where the appointment slots originate.|
|`startDate`|String|Required<br/>Beginning date and time for the slot search in ISO 8601 format (for example, `2026-07-15T00:00:00Z`).|
|`workTypeId`|String|Required<br/>ID of the work type. Required unless service categories, service types, or appointment types are provided.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`availableSlots`|Array|List of available appointment slots for the requested resource and date range.|

## Example

**Sample Request**


```nolang
{
        "inputs": [
        {
        "resourceId": "0Hnxx000000DAxx0AG",
        "resourceType": "Provider",
        "serviceTerritoryId": "0Hhxx000000Efxx0AK",
        "serviceResourceId": "0Hnxx000000DAxx0AG",
        "assetCategory": "",
        "startDate": "2026-07-15T00:00:00Z",
        "endDate": "2026-07-16T00:00:00Z",
        "workTypeId": "08qxx0000009cxxYAA",
        "channelId": "0eFxx000000Mexx2AK",
        "sourceSystem": "Salesforce",
        "serviceCategories": [],
        "serviceTypes": [],
        "appointmentTypes": []
        }
        ]
        }
```

**Sample Response**


```nolang
[
        {
        "availableSlots": [
        {
        "slotId": "slot-xyz-1",
        "slotStartDate": "2026-07-15T11:00:00.000Z",
        "slotEndDate": "2026-07-15T11:30:00.000Z",
        "sourceSystem": "Salesforce"
        },
        {
        "slotId": "slot-xyz-2",
        "slotStartDate": "2026-07-15T14:30:00.000Z",
        "slotEndDate": "2026-07-15T15:00:00.000Z",
        "sourceSystem": "Salesforce"
        }
        ]
        }
        ]
```

