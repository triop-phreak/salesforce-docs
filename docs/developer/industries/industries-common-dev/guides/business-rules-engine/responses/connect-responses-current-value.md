---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03f7fff0c071f4c4af36b34a2af28ed5b93516815e1d1c39488d5e50c33a4887
title: Current Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-current-value.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-current-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3005ccf9cdb57cf9d601fa50fd210b0f9a84b7998f4f11a07e282b55efef4338
products:
  - Industry Solutions
---

# Current Value

Output representation of the current value of the guardrail at a row level.



```nolang
{
  "values": {
    "currentValue": "50"
  }
}
```

| Property Name                              | Type   | Description                                                                    | Filter Group and Version | Available Version |
| ------------------------------------------ | ------ | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `currentValue`                             | String | Current value at a row-level.                                                  | Small, 63.0              | 63.0              |
| {% future %}`resource​Name`{% endfuture %} | String | Unique identifier name of the sObject that the current value is provided from. | Small, 63.0              | 63.0              |
