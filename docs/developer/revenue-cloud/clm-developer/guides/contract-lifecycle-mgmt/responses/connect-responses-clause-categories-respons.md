---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6746762a4435338782032e023515d540cdf2de34935f9dbeea5cac85a4573eb0
title: Clause Library Category Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-clause-categories-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-clause-categories-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d8458dc55e41bae6f4cee04f970171fa259538b344d16f46701a8700f071d7b
products:
  - Salesforce Contracts
---

# Clause Library Category Response

Output representation of the request to retrieve the clause library category configuration.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`clauseCategories`|[Clause Category Response[]](connect-responses-clause-category-respons.md)|The list of clause category configurations.|Small, 57.0|57.0|

## JSON Example


```nolang

{
  "clauseCategories": [
    {
      "id": "0zMRO000000001s", //not a required response field
      "name": "Confidential",
      "usageType": "Contract Clause Category"
    },
    {
      "name": "Environment",
      "usageType": "Disclosure Category"
    }
  ]
}
```

