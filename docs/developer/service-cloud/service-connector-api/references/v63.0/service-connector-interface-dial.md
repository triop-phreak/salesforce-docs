---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2ae59fa7d85bcb71c581a5a83c072886a932fa0db4d1a4a39d47725d8f0ae21
title: dial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-dial.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-dial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81aee5afa37805c0936ae623270677e776cffee3a15a7698a1be9f6f3ef0de28
products:
  - Service Cloud
---

# dial

Dial a contact.

## Signature

`dial(contact, dialOptions) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field       | Type    | Description                                                                                                  |
| ----------- | ------- | ------------------------------------------------------------------------------------------------------------ |
| contact     | Contact | The contact to dial.                                                                                         |
| dialOptions | object  | Specifies whether a call is a callback (`isCallback`) or whether a call is a consult call (`isConsultCall`). |
