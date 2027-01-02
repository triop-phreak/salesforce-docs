---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57b411292f846886bf42070d71f31c827217960219acad820923897324a0ebce
title: Line-Specific Controls with Salesforce Voice with Partner Telephony
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-line-specific-controls.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-line-specific-controls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c23c60a1e568056767063922f4daefcc4a4085a334d669518d2fa829d72510e3
products:
  - Service Cloud Voice
---

# Line-Specific Controls with Salesforce Voice with Partner Telephony

We now support enabling and disabling the Remove Participant UI control for each participant during a conference call. For example, you can disable the Remove Participant UI control for the primary caller.

The Remove Participant button can be disabled by setting the `removeParticipantVariant` parameter of the Service Cloud Connector API `CallInfo` object.

Possible values are:

- `ALWAYS`: Remove participant button is always enabled.
- `NEVER`: Remove participant button is always disabled.
- `ALWAYS_EXCEPT_ON_HOLD`: Remove participant button is disabled when the participant is on hold.

**See Also**

- [_Service Cloud Connector API Reference_](https://developer.salesforce.com/docs/service/service-connector-api/overview)
