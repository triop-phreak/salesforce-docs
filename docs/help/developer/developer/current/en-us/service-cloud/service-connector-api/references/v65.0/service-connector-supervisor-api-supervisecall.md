---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27cff4588c369cfa049a7450a6f0d618c483ff0ddf3e9afae6dcb86e702509d8
title: superviseCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-supervisor-api-supervisecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-api-supervisecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 043c45288e678a0273596b0ffe10a0080ff6e46f3ee4ba04cd6a90c2a85f64b9
products:
  - Service Cloud
---

# superviseCall

Supervise a call. The supervised call is connected and muted. No other call controls exist other than “Leave Call”.

## Signature

The vendor call ID is part of the [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-objects-supervisecallresult.md).

**note:** This method can only be invoked if the rep has the capability `hasSupervisorListenIn`.

`superviseCall(supervisedCallInfo) → Promise.<SuperviseCallResult>`

**Returns:** [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-objects-supervisecallresult.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type               | Description                           |
| ------------------ | ------------------ | ------------------------------------- |
| supervisedCallInfo | SupervisedCallInfo | Info about the call to be supervised. |
