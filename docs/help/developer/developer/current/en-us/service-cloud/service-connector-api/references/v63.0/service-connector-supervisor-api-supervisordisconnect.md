---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90e50218b049a8722a55bebec30d8bb64d13ec050e1466d3370564c30bc5d8b2
title: supervisorDisconnect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-supervisor-api-supervisordisconnect.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-api-supervisordisconnect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dc2294a49774236366162dc6ad082264dcaf114bccf65072c5ef57f6834c850
products:
  - Service Cloud
---

# supervisorDisconnect

Disconnect a supervised call.

## Signature

`supervisorDisconnect(supervisedCallInfo) → Promise.<SupervisorHangupResult>`

**Returns:** [SupervisorHangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-objects-supervisorhangupresult.md) — Represents a result type for an ended supervisor call.

## Parameters

| Field              | Type   | Description                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| supervisedCallInfo | object | Information about the call to be supervised. This value is a JavaScript object with the following properties: `voiceCallId` (unique voice call ID), `callId` (unique vendor call ID), `to` (phone number in the "To" field for outbound calls), `from` (phone number in the "From" field for inbound calls), `callType` (possible values: `Inbound`, `Outbound`, `Transfer`). |
