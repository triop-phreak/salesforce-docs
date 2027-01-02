---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ac3a6283ebba734641ee7ac80a9209305d6ce30742dc098842b26c7fa6f5e19
title: wrapUpCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-wrapupcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-wrapupcall.html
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
