---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6254fe4cfbf78196f68b6c346b404ed8940748ac9ff00d0163842194058af44
title: wrapUpCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-wrapupcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-wrapupcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f1c2bace9ab7b625c20e0187804091e5d76ea336344ebed1b80cbc0676352d9
products:
  - Service Cloud
---

# wrapUpCall

Wrap up a call.

Wrapping up a call removes the rep from wrap-up and returns them to the queue to receive calls.

## Signature

`wrapUpCall(call)`

## Parameters

| Field | Type      | Description                       |
| ----- | --------- | --------------------------------- |
| call  | PhoneCall | The call to wrap up. Required: No |
