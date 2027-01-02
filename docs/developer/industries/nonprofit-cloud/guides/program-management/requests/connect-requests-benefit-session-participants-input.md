---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70698b55af43e2a406c8919b82c52c400173501b9e573818a333d6eb3514ad79
title: Benefit Session Participants Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/program-management/requests/connect-requests-benefit-session-participants-input.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-benefit-session-participants-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54d3185a0f7900691abc7330d4f08204bcb51d93181ee8f34ab8573994caa352
products:
  - Nonprofit
---

# Benefit Session Participants Input

Input representation of the request to add participants to a benefit session.

## Root XML Tag

`<BenefitSessionParticipantsInputRepresentation>`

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

| Name        | Type     | Description                                                                                                                        | Required or Optional | Available Version |
| ----------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `enrollees` | String[] | The list of enrollees to be added to a benefit session. The enrollee can either be a contact, an account, or a program enrollment. | Required             | 57.0              |
