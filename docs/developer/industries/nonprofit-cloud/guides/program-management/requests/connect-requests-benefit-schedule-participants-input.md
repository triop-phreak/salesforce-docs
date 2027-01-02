---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 661843162d78a31bb54831427193c736582fdae2af31c9b824889e2a80c09c97
title: Benefit Schedule Participants Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/requests/connect-requests-benefit-schedule-participants-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-benefit-schedule-participants-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 557a772a54584d5e45fe5a033333b0c5c05a8d30998b3b53eb29a65dd20195ba
products:
  - Nonprofit
---

# Benefit Schedule Participants Input

Input representation of the request to add participants to a benefit schedule.

## Root XML Tag

`<BenefitScheduleParticipantsInputRepresentation>`

## JSON Example



```nolang

{
  "enrollees": {
    "enrolleeList": [
        "003xx000004WhKeAAK"
    ]
  }
}
```

## Properties

| Name        | Type     | Description                                                                                                                         | Required or Optional | Available Version |
| ----------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `enrollees` | String[] | The list of enrollees to be added to a benefit schedule. The enrollee can either be a contact, an account, or a program enrollment. | Required             | 57.0              |
