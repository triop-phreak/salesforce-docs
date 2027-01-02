---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 637f636a6a7c10523e732b4f4404950c9bb1dd0921e5fbaf4600b788ca2186d9
title: supervisorDisconnect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-supervisor-api-supervisordisconnect.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-api-supervisordisconnect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 197a3a6dabd2d2f1cfa552e5f8323cafc4bcd71be842242d54631d7127b212ee
products:
  - Service Cloud
---

# supervisorDisconnect

Disconnect a supervised call.

## Signature

`supervisorDisconnect(supervisedCallInfo) → Promise.<SupervisorHangupResult>`

**Returns:** [SupervisorHangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-objects-supervisorhangupresult.md) — Represents a result type for an ended supervisor call.

## Parameters

| Field              | Type   | Description                                                                                                                                                                                                                                                                                                                                                           |
| ------------------ | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| supervisedCallInfo | object | Information about the call to be supervised. This value is a JavaScript object with the following properties: `voiceCallId` (unique voice call ID), `callId` (unique vendor call ID), `to` (phone number in "To" field for outbound calls), `from` (phone number in "From" field for inbound calls), `callType` (possible values: `Inbound`, `Outbound`, `Transfer`). |
