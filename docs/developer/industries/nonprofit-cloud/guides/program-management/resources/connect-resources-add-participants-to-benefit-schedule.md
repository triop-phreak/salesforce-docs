---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 207a28930c358a6a1a1b80e2ea445b8d2dd395419391696c37f00091534832ea
title: Benefit Schedule Participants (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-add-participants-to-benefit-schedule.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-add-participants-to-benefit-schedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cc3a21aa721964ec91522afb99d4a41018c5e2f28b5d510f6cbc15afe700403
products:
  - Nonprofit
---

# Benefit Schedule Participants (POST)

Asynchronously add participants to a benefit schedule.

## Resource



```nolang
/connect/program-mgmt/benefit-schedules/${benefitScheduleId}/participants
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect​​/program-mgmt/benefit-schedules/${benefitScheduleId}/participants
```

## Available Version

57.0

## HTTP Methods

POST

## Request Body for POST

`<BenefitScheduleParticipantsInputRepresentation>`

### JSON Example



```nolang

{
  "enrollees": {
    "enrolleeList": [
        "003xx000004WhKeAAK"
    ]
  }
}
```

### Properties

| Name        | Type     | Description                                                                                                                         | Required or Optional | Available Version |
| ----------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `enrollees` | String[] | The list of enrollees to be added to a benefit schedule. The enrollee can either be a contact, an account, or a program enrollment. | Required             | 57.0              |

## Response Body for POST

[Benefit Schedule Participants Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-benefit-schedule-participants-output.md)
