---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deb9886b5fe12e9638f3b43ea90f209705c2c5fa5910e09d710bcd8f8e18d308
title: wrapUpCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-wrapupcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-wrapupcall.html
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
