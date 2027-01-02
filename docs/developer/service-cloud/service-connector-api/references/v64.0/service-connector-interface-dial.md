---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 045e6f50ffb755b77d3dde782ea274db4141592aa2e1516aca323896486d055a
title: dial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-dial.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-dial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bec7972893f06381cb4db040db5e80233c29fcd3cf000aaa588c8d19253ffa3
products:
  - Service Cloud
---

# dial

Dial a contact.

## Signature

`dial(contact, dialOptions) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field       | Type    | Description                                                                                                  |
| ----------- | ------- | ------------------------------------------------------------------------------------------------------------ |
| contact     | Contact | The contact to dial.                                                                                         |
| dialOptions | Object  | Specifies whether a call is a callback (`isCallback`) or whether a call is a consult call (`isConsultCall`). |
