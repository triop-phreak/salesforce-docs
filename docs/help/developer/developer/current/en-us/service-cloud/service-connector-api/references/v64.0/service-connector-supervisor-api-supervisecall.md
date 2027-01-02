---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d030884539311c6a0c46a3bf4b47723ab7cce0f5bd8aa2eded2ac5eeca10f3df
title: superviseCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-supervisor-api-supervisecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-api-supervisecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d16c0c891c45965c6f7f6f31e4a517c3c6ea0518b3c7235216ae8dbcc45af9c
products:
  - Service Cloud
---

# superviseCall

Supervise a call. The supervised call is connected and muted. No other call controls exist other than “Leave Call”.

## Signature

The vendor call ID is part of the [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-objects-supervisecallresult.md).

**note:** This method can only be invoked if the rep has the capability `hasSupervisorListenIn`.

`superviseCall(supervisedCallInfo) → Promise.<SuperviseCallResult>`

**Returns:** [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-objects-supervisecallresult.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type               | Description                           |
| ------------------ | ------------------ | ------------------------------------- |
| supervisedCallInfo | SupervisedCallInfo | Info about the call to be supervised. |
