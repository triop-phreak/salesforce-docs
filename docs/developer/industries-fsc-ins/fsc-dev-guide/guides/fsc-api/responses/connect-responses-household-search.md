---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3a0c88c5d1fb3b708ff8c0cbc21dda9cbfba2d69cbb272401f98ec0eff7a10e
title: Household Search Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-household-search.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47a92665fab92e46336e9d38277bcbac706917f256a2e8cc63b94c49fa6f3783
products:
  - Financial Services
---

# Household Search Response

Output representation of the households matching a name search, including enough detail to distinguish between households that share the same name.

## JSON Example


```nolang
{
  "households": [
    {
      "householdId": "001xx000003DABC",
      "name": "Smith Household",
      "primaryMemberName": "John Smith",
      "primaryMemberContactId": "003xx000004XYZ",
      "billingCity": "San Francisco",
      "billingState": "CA"
    },
    {
      "householdId": "001xx000003DEFG",
      "name": "Smith Household",
      "primaryMemberName": "Robert Smith",
      "primaryMemberContactId": "003xx000004LMN",
      "billingCity": "New York",
      "billingState": "NY"
    },
    {
      "householdId": "001xx000003DHIJ",
      "name": "Smith Family Household",
      "primaryMemberName": "Emily Smith",
      "primaryMemberContactId": "003xx000004PQR",
      "billingCity": "Chicago",
      "billingState": "IL"
    }
  ],
  "hasMoreMatches": false,
  "isSuccess": true,
  "errorMessage": null
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorMessage`|String|Error message when the operation fails.|Big, 68.0|68.0|
|`hasMoreMatches`|Boolean|Indicates whether the response includes more households that match the search text (`true`) or not (`false`).|Big, 68.0|68.0|
|`households`|[Household Search Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-household-search-result.md)[]|List of unique households that match the search criteria. Empty when no matching households are found.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the search operation completed successfully (`true`) or not (`false`).|Big, 68.0|68.0|

