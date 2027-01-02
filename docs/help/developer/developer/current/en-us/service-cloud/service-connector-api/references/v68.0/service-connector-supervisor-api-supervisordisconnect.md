---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 919ddf4c806cf016e70a0a695f805897c9efb8ceb805a17f63f3966b585946dc
title: supervisorDisconnect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-supervisor-api-supervisordisconnect.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-api-supervisordisconnect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cde452753b4510176a520fada8f9038ae15d4266284ef3bed3b713f4d099ef3
products:
  - Service Cloud
---

# supervisorDisconnect

Disconnect a supervised call.

## Signature

`supervisorDisconnect(supervisedCallInfo) → Promise.<SupervisorHangupResult>`

**Returns:** [SupervisorHangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-objects-supervisorhangupresult.md) — Represents a result type for an ended supervisor call.

## Parameters

| Field              | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| supervisedCallInfo | object | Information about the call to be supervised. This value is a JavaScript object with the following properties: `voiceCallId` (the unique voice call ID), `callId` (the unique vendor call ID), `to` (the phone number in the "To" field for outbound calls), `from` (the phone number in the "From" field for inbound calls), `callType` (the type of call; possible values: `Inbound`, `Outbound`, `Transfer`). |
