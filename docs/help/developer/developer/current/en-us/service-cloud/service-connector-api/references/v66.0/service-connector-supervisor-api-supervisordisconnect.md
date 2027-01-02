---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 542af0c1a7e25f06eef394a2a4da3ad7b154d5224825c3aceed98f674d8fec9d
title: supervisorDisconnect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-supervisor-api-supervisordisconnect.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-api-supervisordisconnect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5be8d076dc8f1312fa63f9aa68e8ecc1a09b14a6236b6b722974db5d7bbd083b
products:
  - Service Cloud
---

# supervisorDisconnect

Disconnect a supervised call.

## Signature

`supervisorDisconnect(supervisedCallInfo) → Promise.<SupervisorHangupResult>`

**Returns:** [SupervisorHangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisorhangupresult.md) — Represents a result type for an ended supervisor call.

## Parameters

| Field              | Type   | Description                                                                                                                                                                                                                                                                                                                                                           |
| ------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| supervisedCallInfo | object | Information about the call to be supervised. This value is a JavaScript object with the following properties: `voiceCallId` (unique voice call ID), `callId` (unique vendor call ID), `to` (phone number in "To" field for outbound calls), `from` (phone number in "From" field for inbound calls), `callType` (possible values: `Inbound`, `Outbound`, `Transfer`). |
