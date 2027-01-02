---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecd1ff5fd5f981d5df7278889d6f3d51473f57219f0a587bf397cdd2d7c3dccd
title: Preview Benefit Session Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/requests/connect-requests-preview-benefit-session-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-preview-benefit-session-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1310687f8f781d288d7c2a7023564e567fd24de87b46fd50409c54af3b51bc21
products:
  - Nonprofit
---

# Preview Benefit Session Input

Input representation of the benefit scheduling session preview request.

## Root XML Tag

`<PreviewBenefitSessionInputRepresentation>`

## JSON Example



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

## Properties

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
