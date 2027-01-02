---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20057143b02363b5550aa1c3ef7494c3c15923169d2fbd434dc2c0c438982a15
title: Benefit Schedule Participants (DELETE)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/resources/connect-resources-remove-benefitschedule-participant.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-resources-remove-benefitschedule-participant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44013e525191f41e07785a8424b9bbc6898ad1f4855a2d81d16345a8635ad173
products:
  - Nonprofit
---

# Benefit Schedule Participants (DELETE)

Remove participants from a benefit schedule asynchronously.

Remove participants from a benefit schedule asynchronously. Include benefit schedule assignment records in the API's operation. Benefit schedule assignments enable accurate updating of end dates when removing participants from sessions.

Removing a participant from a benefit schedule:

- Updates the end date of all the active benefit schedule assignments associated with the participant to a current date. If a future session's `startingBenefitSessionId` is provided, Salesforce updates the end date for the benefit schedule assignments to the end date of that session. If the session is in the past or no `startingBenefitSessionId` is provided, Salesforce updates the end date to the current date.
- Deletes benefit disbursements for future sessions whose attendance wasn’t changed from the default `Enrolled` status to `Completed`, `Excused`, or `Absent`. If a `startingBenefitSessionId` is provided, Salesforce removes participants from that session onwards, including past and future sessions. If a `startingBenefitSessionId` isn’t provided, Salesforce removes participants from current and future sessions.

## Resource



```nolang
/connect/program-mgmt/benefit-schedules/${benefitScheduleId}/benefit-assignments
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/program-mgmt/benefit-schedules/BS-000000006/benefit-assignments?ids=BA-000000001,BA-000000002
```



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/program-mgmt/benefit-schedules/${benefitScheduleId}/benefit-assignments?ids=BA-000000001,BA-000000002&startingBenefitSessionId=BS-000000001
```

## Available Version

59.0

## HTTP Methods

DELETE

## Query Parameters for DELETE

| Parameter Name             | Type     | Description                                                                                                                                                                                                                                                               | Required or Optional | Available Version |
| -------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `ids`                      | String[] | Valid IDs of benefit assignments related to the participants to be removed.<br/>You can provide a maximum of 100 IDs.                                                                                                                                                     | Required             | 59.0              |
| `startingBenefitSessionId` | String[] | Valid benefit session ID associated with the benefit assignment IDs. If provided, the operation will affect that session and all subsequent sessions where attendance is yet to be marked. If not provided, the operation will default to affecting only future sessions. | Optional             | 61.0              |
