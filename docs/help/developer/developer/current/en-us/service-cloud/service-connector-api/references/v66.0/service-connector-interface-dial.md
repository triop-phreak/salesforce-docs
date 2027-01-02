---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 371e7474026092ed1932e3e9d7043bd8feead1cd4e9d56081ac32bcb808b62c5
title: dial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-dial.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-dial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65930b1aef9f3562bf02d3c4a54bd3066ca833188c80cd35fafd053220c77730
products:
  - Service Cloud
---

# dial

Dial a contact.

## Signature

`dial(contact, dialOptions) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field       | Type    | Description                                                                                                  |
| ----------- | ------- | ------------------------------------------------------------------------------------------------------------ |
| contact     | Contact | The contact to dial.                                                                                         |
| dialOptions | Object  | Specifies whether a call is a callback (`isCallback`) or whether a call is a consult call (`isConsultCall`). |
