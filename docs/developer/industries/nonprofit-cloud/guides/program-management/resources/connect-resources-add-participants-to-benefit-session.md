---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13b41086dcb1d1c65f2a5090f5f97b047709b890e18064bcc35a3e4e1d3301d3
title: Benefit Session Participants (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-add-participants-to-benefit-session.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-add-participants-to-benefit-session.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 927bf70b3d529921846b8a5bc8971c29227f844b7937ee23e9b0ba8b62af62c3
products:
  - Nonprofit
---

# Benefit Session Participants (POST)

Add participants to a benefit session.

## Resource



```nolang
/connect/program-mgmt/benefit-schedules/${benefitScheduleId}/benefit-sessions/${benefitSessionId}/participants
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect​​/program-mgmt/benefit-schedules/${benefitScheduleId}/benefit-sessions/${benefitSessionId}/participants
```

## Available Version

57.0

## HTTP Methods

POST

## Request Body for POST

`<BenefitSessionParticipantsInputRepresentation>`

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

| Name        | Type     | Description                                                                                                                        | Required or Optional | Available Version |
| ----------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `enrollees` | String[] | The list of enrollees to be added to a benefit session. The enrollee can either be a contact, an account, or a program enrollment. | Required             | 57.0              |

## Response Body for POST

[Benefit Session Participants Output](https://developer.salesforce.com/docs/industries/nonprofit-cloud/responses/connect-responses-benefit-session-participants-output.md)
