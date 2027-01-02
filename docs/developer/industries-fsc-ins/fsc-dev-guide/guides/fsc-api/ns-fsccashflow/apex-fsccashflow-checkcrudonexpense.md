---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b444264001652ce616d29b5bae4d5d289f4ed63c4fe45fb6c0e6ebbd7c84bf5
title: CheckCrudOnExpense
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccashflow/apex-fsccashflow-checkcrudonexpense.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-checkcrudonexpense.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea3bacd4d2a0cb8b408994c0591f8b2e40dfbda3e2d318d8fadcf648dc6b0f15
products:
  - Financial Services
---

# `CheckCrudOnExpense`

Checks create, update and delete access on partyExpense entity.

## Signature

`call(String action, Map<String, Object> args`

## Return Value

Returns True or False based on whether create, update and delete access on the partyExpense entity is given.

## Examples

Output JSON example of the action are as follows.

Output format:


```json
{ "isCreatable" : "true", "isUpdateable" : "true", "isDeletable": "true" }
```

