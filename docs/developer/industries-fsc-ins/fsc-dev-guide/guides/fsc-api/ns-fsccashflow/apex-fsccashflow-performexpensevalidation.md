---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bd9d0645fb4e196ded8b6b4298866691bbc06aa6676fcba2f2f18abd4ff1685
title: PerformExpenseValidation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccashflow/apex-fsccashflow-performexpensevalidation.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-performexpensevalidation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c796758b9a8f283bbae0af54a8b6fdb37b890890361bad2546a45b27ab8346b
products:
  - Financial Services
---

# `PerformExpenseValidation`

Performs validations on Party Income records.

## Signature

`call(String action, Map<String, Object> args`

## Return Value

Returns a list of picklist labels for Party Income frequency.

## Examples

Output JSON example of the actions are as follows.

Output format:


```json
{
    "Required fields": "Expense Type, Member, Amount, Start Date, Frequency"
}

```

