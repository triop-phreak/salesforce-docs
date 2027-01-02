---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd32f860d2412812a389ceb70b9095b5c5aa3744bd4497c0ac6c54fe258a0fec
title: Benefit Schedule Sessions Preview (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-benefit-scheduling-session-preview.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-benefit-scheduling-session-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f130b302e7aefaceb2c8f1bdbae6885bae65a8639b9d8ec777f14b33683da689
products:
  - Nonprofit
---

# Benefit Schedule Sessions Preview (POST)

Create a preview of the benefit scheduling session. Users can preview the benefit sessions before they are created.

## Resource



```nolang
/connect/program-mgmt/benefit-schedules
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect​​/program-mgmt/benefit-schedules
```

## Available Version

57.0

## HTTP Methods

POST

## Request Body for POST

`<PreviewBenefitSessionInputRepresentation>`

### JSON Example



```nolang

{
  "benefitScheduleName": "Nov Weekday schedule",
  "firstSessionStartDate": "2022-11-14T14:30:00.000",
  "firstSessionEndDate": "2022-11-14T15:00:00.000",
  "scheduleFrequency": "Weekly",
  "scheduleDays": 96,
  "mode": "dryRun",
  "noOfSessions": 5,
  "totalRecurrencesCount": 10
}
```

### Properties

| Name                    | Type    | Description                                                                            | Required or Optional | Available Version |
| ----------------------- | ------- | -------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `benefitScheduleName`   | String  | The name of the benefit schedule.                                                      | Required             | 57.0              |
| `firstSessionEndDate`   | String  | The date and time when the first session ends in the benefit schedule.                 | Required             | 57.0              |
| `firstSessionStartDate` | String  | The date and time when the first session starts in the benefit schedule.               | Required             | 57.0              |
| `mode`                  | String  | The mode of the benefit schedule. The `dryRun` mode indicates that no data is created. | Optional             | 57.0              |
| `noOfSessions`          | Integer | The maximum number of participants in a session. Default value is 5.                   | Optional             | 57.0              |
| `scheduleDays`          | Integer | The number of days in a week when the benefit schedule is executed.                    | Optional             | 57.0              |
| `scheduleEndDate`       | String  | The date when the benefit schedule ends.                                               | Optional             | 57.0              |
| `scheduleFrequency`     | String  | The frequency at which the benefit schedule is executed.                               | Optional             | 57.0              |
| `totalRecurrencesCount` | Integer | The number of times the benefit schedule is executed.                                  | Optional             | 57.0              |

## Response Body for POST

[Preview Benefit Sessions Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-preview-benefit-sessions-output.md)
