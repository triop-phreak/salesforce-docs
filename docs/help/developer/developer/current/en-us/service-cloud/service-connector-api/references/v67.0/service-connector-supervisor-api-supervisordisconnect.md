---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 011010342c0882e56fe446ebc557bea19bb5dc2563ff410a2d82c7595038cb43
title: supervisorDisconnect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-supervisor-api-supervisordisconnect.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-api-supervisordisconnect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 723ccebd38305639fd8c903f31a826288f7ffe65a686349da5c8d19b2b7b4122
products:
  - Service Cloud
---

# supervisorDisconnect

Disconnect a supervised call.

## Signature

`supervisorDisconnect(supervisedCallInfo) → Promise.<SupervisorHangupResult>`

**Returns:** [SupervisorHangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-objects-supervisorhangupresult.md) — Represents a result type for an ended supervisor call.

## Parameters

| Field              | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| supervisedCallInfo | object | Information about the call to be supervised. This value is a JavaScript object with the following properties: `voiceCallId` (the unique voice call ID), `callId` (the unique vendor call ID), `to` (the phone number in the "To" field for outbound calls), `from` (the phone number in the "From" field for inbound calls), `callType` (the type of call; possible values: `Inbound`, `Outbound`, `Transfer`). |
