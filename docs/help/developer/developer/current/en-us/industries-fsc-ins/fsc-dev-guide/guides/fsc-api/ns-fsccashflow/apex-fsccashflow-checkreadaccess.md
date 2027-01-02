---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73a6d09605535b3f3710d3a662ad21351fa8e3d58733a7691daf2974af020f6a
title: CheckReadAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccashflow/apex-fsccashflow-checkreadaccess.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-checkreadaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f793d0771c166cec420136146062e451ee5ec65c862984ee3b2840398a7534f3
products:
  - Financial Services
---

# `CheckReadAccess`

Checks for read access on the partyIncome and partyExpense entities.

## Signature

`call(String action, Map<String, Object> args`

## Return Value

Returns True or False based on whether read access is granted or not.

## Examples

Output JSON example of the action are as follows.

Output format:


```json
{ "isAccessible" : "true" }
```

