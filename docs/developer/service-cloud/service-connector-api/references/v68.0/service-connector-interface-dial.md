---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cb2212f62d965a689a772ec716234115b7d55012f9eb3f7e536843181946276
title: dial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-dial.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-dial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f8a0893c6a53d0fd8b133d87d4a4dfca62515e71cf6ccec83b63748947c1add
products:
  - Service Cloud
---

# dial

Dial a contact.

## Signature

`dial(contact, dialOptions) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field       | Type    | Description                                                                                                  |
| ----------- | ------- | ------------------------------------------------------------------------------------------------------------ |
| contact     | Contact | The contact to dial.                                                                                         |
| dialOptions | Object  | Specifies whether a call is a callback (`isCallback`) or whether a call is a consult call (`isConsultCall`). |
