---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e8ca2f80543b2347fc21774ddbd646eb18db28785793ff1512345cc7234da29
title: wrapUpCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-wrapupcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-wrapupcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 766ff18631a16833bf53c3a207baa4d423fc6c36e8cb8dd20f6d90d8e4c07e7f
products:
  - Service Cloud
---

# wrapUpCall

Wrap up a call.

Wrapping up a call removes the rep from wrap-up and returns them to the queue to receive calls.

## Signature

`wrapUpCall(call)`

## Parameters

| Field | Type      | Description          | Required |
| ----- | --------- | -------------------- | -------- |
| call  | PhoneCall | The call to wrap up. | No       |
