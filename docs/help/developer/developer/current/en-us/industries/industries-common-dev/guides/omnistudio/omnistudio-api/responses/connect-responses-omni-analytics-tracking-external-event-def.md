---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02dbfa50c9f3fe5c6516fadb7e5d84bff831c3b18e87b70fb1cbac92060878cb
title: Omni Analytics External Tracking Event Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-omni-analytics-tracking-external-event-def.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-tracking-external-event-def.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d698f88ac083f9e107cd7dc315c7bbfc6111b7529f8f72c3a7ac39ab758f6dbb
products:
  - Industry Solutions
---

# Omni Analytics External Tracking Event Definition

An event type on an external tracking configuration, including the payload template and inclusion rules.

## JSON Example



```nolang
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
```

## Properties

| Property Name                 | Type   | Description                                                                                                                                    | Filter Group and Version | Available Version |
| ----------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `componentType`               | String | Type of component that this event definition tracks.                                                                                       | Small, 60.0              | 60.0              |
| `description`                 | String | Description of the external tracking event type.                                                                                           | Small, 60.0              | 60.0              |
| `identifier`                  | String | 18-character Salesforce record ID of the external tracking event definition.                                                              | Small, 60.0              | 60.0              |
| `inclusionRule`               | String | Rules that evaluate data in the event payload and decide whether the event is sent.                                                       | Small, 60.0              | 60.0              |
| `name`                        | String | Name of the external tracking event type.                                                                                                  | Small, 60.0              | 60.0              |
| `omniExtTrackingDefId`        | String | Identifier of the parent external tracking configuration.                                                                                  | Small, 60.0              | 60.0              |
| `omniExtTrackingEventDefKey`  | String | UUID that Salesforce generates to identify this record across orgs.                                                                       | Small, 60.0              | 60.0              |
| `payloadTemplate`             | String | Payload template, with placeholders for runtime data. At runtime, this template is used to build the payload that is sent to the external analytics service. | Small, 60.0              | 60.0              |
