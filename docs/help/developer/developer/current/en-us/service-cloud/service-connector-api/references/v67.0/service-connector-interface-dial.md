---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9edcd3e100bb5169eb0c802d2ead254725e7d22c907ca3c2a8bf94897611fa3
title: dial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-dial.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-dial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ecaa09116def600fb165ebcd8ced37ecce9828e78960a7dbef064f88fc13dbc
products:
  - Service Cloud
---

# dial

Dial a contact.

## Signature

`dial(contact, dialOptions) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field       | Type    | Description                                                                                                  |
| ----------- | ------- | ------------------------------------------------------------------------------------------------------------ |
| contact     | Contact | The contact to dial.                                                                                         |
| dialOptions | Object  | Specifies whether a call is a callback (`isCallback`) or whether a call is a consult call (`isConsultCall`). |
