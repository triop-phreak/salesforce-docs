---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d3e4d5bccdb37abb8e9289789c0cf05bdd6d61811ddf8ba7cd5c5733c11f01a
title: CheckCrudOnIncome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccashflow/apex-fsccashflow-checkcrudonincome.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-checkcrudonincome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c0be3e23ab2aad08b320a9a1d835dceb80d71b385897af972adae61d2a5002b
products:
  - Financial Services
---

# `CheckCrudOnIncome`

Checks create, update and delete access on partyIncome entity.

## Signature

`call(String action, Map<String, Object> args`

## Return Value

Returns True or False based on whether create, update and delete access on the partyIncome entity is given.

## Examples

Output JSON example of the action are as follows.

Output format:


```json
{ "isCreatable" : "true", "isUpdateable" : "true", "isDeletable": "true" }
```

