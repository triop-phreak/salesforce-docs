---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f0d3cae488a8619419bd72182c58dee0cb2ba8342024fbc7dc04a4aff307398
title: supervisorBargeIn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-supervisor-api-supervisorbargein.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-api-supervisorbargein.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95b5aa7386f9b68ef8371508f8c077419200cefff659bc77e61877e53b835ac3
products:
  - Service Cloud
---

# supervisorBargeIn

Barge in on a call as a supervisor. The supervisor becomes a new participant in the call. The supervisor is unmuted and has the usual call controls (mute, hold, and recording toggles).

**note:** This method can only be invoked if the rep has the capability `hasSupervisorBargeIn`.

## Signature

`supervisorBargeIn(supervisedCallInfo) → Promise.<SupervisedCallResult>`

**Returns:** [SupervisedCallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-objects-supervisedcallinfo.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type               | Description                           |
| ------------------ | ------------------ | ------------------------------------- |
| supervisedCallInfo | SupervisedCallInfo | Info about the call to be supervised. |
