---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dfe7308a0fa81aefab569526f49671d5bba0610e266f5603472722d84e70cb2
title: Omni Analytics Tracking Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-omni-analytics-tracking-group.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omni-analytics-tracking-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4ad0bdc22227d15479d562f0e66641eea9af0903f6f9adbb27a8d96c273f655
products:
  - Industry Solutions
---

# Omni Analytics Tracking Group

A tracking group that organizes Omni Analytics components and controls how long their data is kept.

## JSON Example



```nolang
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
```

## Properties

| Property Name          | Type   | Description                                                                                                           | Filter Group and Version | Available Version |
| ---------------------- | ------ | --------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `description`          | String | Description of the Omni Analytics tracking group.                                                                 | Small, 60.0              | 60.0              |
| `endDate`              | String | Date when the group became inactive and is ready for deletion.                                                   | Small, 60.0              | 60.0              |
| `groupType`            | String | Group type. Possible values are `Internal` and `External`.                                                       | Small, 60.0              | 60.0              |
| `identifier`           | String | 18-character Salesforce record ID of the tracking group.                                                         | Small, 60.0              | 60.0              |
| `isActive`             | String | Indicates whether the group is active. Valid values are `true` and `false`. The default value is `true`.             | Small, 60.0              | 60.0              |
| `maxAgeInDays`         | String | Maximum number of days that the group and its analytics data stay active. After this period, the data is deleted. | Small, 60.0              | 60.0              |
| `name`                 | String | Unique name of the tracking group.                                                                                | Small, 60.0              | 60.0              |
| `omniExtTrackingDefId` | String | Identifier of the external tracking configuration associated with the tracking group.                            | Small, 60.0              | 60.0              |
| `omniTrackingGroupKey` | String | UUID that Salesforce generates to identify this record across orgs.                                              | Small, 60.0              | 60.0              |
| `startDate`            | String | Date when the group became active.                                                                               | Small, 60.0              | 60.0              |
