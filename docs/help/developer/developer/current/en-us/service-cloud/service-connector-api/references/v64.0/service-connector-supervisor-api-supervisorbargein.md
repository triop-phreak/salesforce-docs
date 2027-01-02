---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f43bf442aabe391398c2557594dc75056f77cafdd3d5cf3c0f8d015f8c30c534
title: supervisorBargeIn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-supervisor-api-supervisorbargein.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-api-supervisorbargein.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c5c9424561a7b1f78af7dd9d384aec820f9c409d0e2a5d740086c082a5dab4a
products:
  - Service Cloud
---

# supervisorBargeIn

Barge in on a call as a supervisor. The supervisor becomes a new participant in the call. The supervisor is unmuted and has the usual call controls (mute, hold, and recording toggles).

## Signature

**note:** This method can only be invoked if the rep has the capability `hasSupervisorBargeIn`.

`supervisorBargeIn(supervisedCallInfo) → Promise.<SuperviseCallResult>`

**Returns:** [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-objects-supervisecallresult.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type               | Description                           |
| ------------------ | ------------------ | ------------------------------------- |
| supervisedCallInfo | SupervisedCallInfo | Info about the call to be supervised. |
