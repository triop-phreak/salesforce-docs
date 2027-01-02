---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c581451ef7c8947bf269f99d76b648ba11315d1fd1a2092fd119e14c4ffc00cf
title: supervisorBargeIn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-supervisor-api-supervisorbargein.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-api-supervisorbargein.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8a1929a32df2fe41388a5a2a052d2ce1d6c3d5273b21e6418300e0dadaa9c22
products:
  - Service Cloud
---

# supervisorBargeIn

Barge in on a call as a supervisor. The supervisor becomes a new participant in the call. The supervisor is unmuted and has the usual call controls (mute, hold, and recording toggles).

**note:** This method can only be invoked if the rep has the capability `hasSupervisorBargeIn`.

## Signature

`supervisorBargeIn(supervisedCallInfo) → Promise.<SupervisedCallResult>`

**Returns:** [SupervisedCallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisedcallinfo.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type                                                                             | Description                           |
| ------------------ | -------------------------------------------------------------------------------- | ------------------------------------- |
| supervisedCallInfo | [SupervisedCallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisedcallinfo.md) | Info about the call to be supervised. |
