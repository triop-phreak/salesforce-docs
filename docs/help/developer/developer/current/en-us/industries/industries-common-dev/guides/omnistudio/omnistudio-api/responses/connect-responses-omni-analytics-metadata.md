---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 132583ed541ee19911c5f6ce5e8a961558838e1203b636ada6374096abc32457
title: Omni Analytics Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-omni-analytics-metadata.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d0809fd3f23467d67e6b0ec212d8342ac3661cae346a37bc86d30bf6013857c
products:
  - Industry Solutions
---

# Omni Analytics Metadata

Omni Analytics metadata returned by the API, including org-wide settings, tracking components, tracking groups, and external tracking definitions.

## JSON Example



```nolang
{
  "omniAnalyticsSettings": [
    {
      "name": "EnableInternalTracking",
      "value": "true"
    }
  ],
  "trackingComponents": [
    {
      "componentIdentifier": "0jNxx0000000001AAA",
      "componentType": "OmniScript",
      "componentVersion": "1",
      "identifier": "0jOxx0000000001AAA",
      "name": "IntakeScriptTracking",
      "omniTrackingCompGroupId": "0jPxx0000000001AAA",
      "omniTrackingComponentDefKey": "8c1f2a40-6b3e-4d91-9a27-1f0c6e5b4a33"
    }
  ],
  "trackingExternalDefintions": [
    {
      "description": "Sends Omni Analytics events to Google Analytics.",
      "identifier": "0jQxx0000000001AAA",
      "isActive": "true",
      "name": "GoogleAnalytics",
      "omniExtTrackingDefKey": "b7e4c1d2-91aa-4f30-8c55-2a6d0e9f1180",
      "trackingFrameworkInformation": "{\"endpoint\":\"https://www.google-analytics.com/mp/collect\",\"parameters\":[\"measurement_id\",\"api_secret\"]}",
      "trackingServiceProvider": "Google"
    }
  ],
  "trackingExternalEventDefintions": [
    {
      "componentType": "OmniScript",
      "description": "Tracks a completed OmniScript step.",
      "identifier": "0jRxx0000000001AAA",
      "inclusionRule": "eventType == 'StepComplete'",
      "name": "StepComplete",
      "omniExtTrackingDefId": "0jQxx0000000001AAA",
      "omniExtTrackingEventDefKey": "c3a9e7b1-44d2-4e88-b016-9f2a7c5d3301",
      "payloadTemplate": "{\"event\":\"{eventType}\",\"component\":\"{componentId}\"}"
    }
  ],
  "trackingGroups": [
    {
      "description": "Tracks public website OmniScripts.",
      "endDate": "2026-12-31T00:00:00.000Z",
      "groupType": "External",
      "identifier": "0jPxx0000000001AAA",
      "isActive": "true",
      "maxAgeInDays": "90",
      "name": "WebTracking",
      "omniExtTrackingDefId": "0jQxx0000000001AAA",
      "omniTrackingGroupKey": "d4f8a2c0-17b6-4a55-90ee-6c3b1d8a7742",
      "startDate": "2026-01-01T00:00:00.000Z"
    }
  ]
}
```

## Properties

| Property Name                    | Type                                                                                                         | Description                                                          | Filter Group and Version | Available Version |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- | ------------------------ | ----------------- |
| `omniAnalyticsSettings`          | [Omni Analytics Setting](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-setting.md)[]                                      | Org-wide Omni Analytics settings.                                | Small, 60.0              | 60.0              |
| `trackingComponents`             | [Omni Analytics Tracking Component](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-tracking-component.md)[]                | Tracking component definitions returned for this request.        | Small, 60.0              | 60.0              |
| `trackingExternalDefintions`     | [Omni Analytics External Tracking Definition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-tracking-external-def.md)[]   | External tracking definitions returned for this request.         | Small, 60.0              | 60.0              |
| `trackingExternalEventDefintions`| [Omni Analytics External Tracking Event Definition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-tracking-external-event-def.md)[] | External tracking event definitions returned for this request. | Small, 60.0              | 60.0              |
| `trackingGroups`                 | [Omni Analytics Tracking Group](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-tracking-group.md)[]                        | Tracking groups returned for this request.                       | Small, 60.0              | 60.0              |
