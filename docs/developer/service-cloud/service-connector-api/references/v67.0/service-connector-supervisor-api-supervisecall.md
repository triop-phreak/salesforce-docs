---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e1c53ae3368ac577e4052173a854fd8afd1987700066409460434d4d2e03618
title: superviseCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-supervisor-api-supervisecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-api-supervisecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7289fa74cc2aaca39eb479475708b913048d8eb74ded680a97322debdc15f394
products:
  - Service Cloud
---

# superviseCall

Supervise a call. The supervised call is connected and muted. No other call controls exist other than “Leave Call”.

The vendor call ID is part of the [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-objects-supervisecallresult.md).

**note:** This method can only be invoked if the rep has the capability `hasSupervisorListenIn`.

## Signature

`superviseCall(supervisedCallInfo) → Promise.<SuperviseCallResult>`

**Returns:** [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-objects-supervisecallresult.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type               | Description                           |
| ------------------ | ------------------ | ------------------------------------- |
| supervisedCallInfo | SupervisedCallInfo | Info about the call to be supervised. |
