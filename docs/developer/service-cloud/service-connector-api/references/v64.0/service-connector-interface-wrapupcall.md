---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8db4558cd69d2488d4f27c6fcf4a000501aa498c189122e348982d150003227f
title: wrapUpCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-wrapupcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-wrapupcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8db5e819de909a34404d1615485396e451dcafc635b1212a16ee7bcdeb99d99f
products:
  - Service Cloud
---

# wrapUpCall

Wrap up a call.

## Signature

Wrapping up a call removes the rep from wrap-up and returns them to the queue to receive calls.

`wrapUpCall(call)`

## Parameters

| Field | Type      | Description          | Required |
| ----- | --------- | -------------------- | -------- |
| call  | PhoneCall | The call to wrap up. | No       |
