---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de6cdef9a9d384c317d4f2eaa22482a34cac3bad56526a7b949d3390089e46f5
title: supervisorBargeIn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-supervisor-api-supervisorbargein.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-api-supervisorbargein.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 487ae333982daa4e2dca3eb83cf754a8eb9eeda61b1a4e84753a1d1eeff5a5d6
products:
  - Service Cloud
---

# supervisorBargeIn

Barge in on a call as a supervisor. The supervisor becomes a new participant in the call. The supervisor is unmuted and has the usual call controls (mute, hold, and recording toggles).

## Signature

**note:** This method can only be invoked if the rep has the capability `hasSupervisorBargeIn`.

`supervisorBargeIn(supervisedCallInfo) → Promise.<SuperviseCallResult>`

**Returns:** [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-objects-supervisecallresult.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type               | Description                           |
| ------------------ | ------------------ | ------------------------------------- |
| supervisedCallInfo | SupervisedCallInfo | Info about the call to be supervised. |
