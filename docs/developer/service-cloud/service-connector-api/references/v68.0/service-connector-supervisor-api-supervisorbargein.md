---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab23bc1d40b2abf0bbdc973c0ecc6869b6309f26843c656b5851a0b969da49cb
title: supervisorBargeIn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-supervisor-api-supervisorbargein.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-api-supervisorbargein.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9143b520e96745065ed6fe92fd835f52757feff5d9ebe08b1ad3e5f859e9459
products:
  - Service Cloud
---

# supervisorBargeIn

Barge in on a call as a supervisor. The supervisor becomes a new participant in the call. The supervisor is unmuted and has the usual call controls (mute, hold, and recording toggles).

**note:** This method can only be invoked if the rep has the capability `hasSupervisorBargeIn`.

## Signature

`supervisorBargeIn(supervisedCallInfo) → Promise.<SupervisedCallResult>`

**Returns:** [SupervisedCallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-objects-supervisedcallinfo.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type               | Description                           |
| ------------------ | ------------------ | ------------------------------------- |
| supervisedCallInfo | SupervisedCallInfo | Info about the call to be supervised. |
