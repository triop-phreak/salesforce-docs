---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98eb97ea8d03757e4b425d7d6f6fc29a6b9e9da2df4ecc41577b5e84f679b514
title: Customer Account Merge Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/responses/connect-responses-merge-customer-account-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-merge-customer-account-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 241fd0e912eed20b1703d5a5862646d935b200cdc6ba39732b3f4c19aecd4c8f
products:
  - Life Sciences
---

# Customer Account Merge Output

Output representation of the response for a successful account merge operation.

## JSON example


```json
{
  "code": "",
  "success": true,
  "message": "",
  "mergedAccountIds": [
    {
      "accountId": "001xx000002kl8xxFV"
    },
    {
      "accountId": "001xx000003mn9xxGW"
    }
  ]
}
```

## Properties

|Name|Type|Description|Filter Group and Version|Available Version|
|----|----|-----------|------------------------|-----------------|
|`code`|String|Code that represents the status of the operation.|Small, 65.0|65.0|
|`merged​AccountIds`|String[]|List of the Consolidated Account IDs that were successfully merged.|Small, 65.0|65.0|
|`message`|String|Message related to the status of the operation.|Small, 65.0|65.0|
|`success`|Boolean|Indicates whether the entire merge operation was successful.|Small, 65.0|65.0|

