---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41b69ec6ebeedd04260a82264ec79ec88bdc3eb7b741f62382e2cc4cb301294a
title: superviseCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-supervisor-api-supervisecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-api-supervisecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c2cd2fae0234a7d6f06cf1eb0ddc55a643b6a48a907de3da9383701628bb492
products:
  - Service Cloud
---

# superviseCall

Supervise a call. The supervised call is connected and muted. No other call controls exist other than “Leave Call”.

The vendor call ID is part of the [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-objects-supervisecallresult.md).

**note:** This method can only be invoked if the rep has the capability `hasSupervisorListenIn`.

## Signature

`superviseCall(supervisedCallInfo) → Promise.<SuperviseCallResult>`

**Returns:** [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-objects-supervisecallresult.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type               | Description                           |
| ------------------ | ------------------ | ------------------------------------- |
| supervisedCallInfo | SupervisedCallInfo | Info about the call to be supervised. |
