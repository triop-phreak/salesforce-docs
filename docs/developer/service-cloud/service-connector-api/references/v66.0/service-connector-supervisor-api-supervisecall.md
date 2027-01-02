---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4382e895d7de4fedd2e8729e65d09acca5e87191b096ca6cd02466426e3e5fe9
title: superviseCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-supervisor-api-supervisecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-api-supervisecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97e052fe51b5988e31ebd5b921ab959b2f83800408552ad9be97add5f5ec558f
products:
  - Service Cloud
---

# superviseCall

Supervise a call. The supervised call is connected and muted. No other call controls exist other than “Leave Call”.

The vendor call ID is part of the [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisecallresult.md).

**note:** This method can only be invoked if the rep has the capability `hasSupervisorListenIn`.

## Signature

`superviseCall(supervisedCallInfo) → Promise.<SuperviseCallResult>`

**Returns:** [SuperviseCallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisecallresult.md) — Represents the result when supervising a call.

## Parameters

| Field              | Type                                                                             | Description                           |
| ------------------ | -------------------------------------------------------------------------------- | ------------------------------------- |
| supervisedCallInfo | [SupervisedCallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisedcallinfo.md) | Info about the call to be supervised. |
