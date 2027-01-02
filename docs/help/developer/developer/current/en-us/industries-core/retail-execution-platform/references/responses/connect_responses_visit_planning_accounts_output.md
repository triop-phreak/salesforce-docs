---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 121a7047c9d8fab9a4cb7277642abe28f95021eab078a48cb20c5cd284f54371
title: Visit Planning Accounts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_visit_planning_accounts_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_visit_planning_accounts_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49dcd3d5062cd551cabffd849298c248a0b15197a9c5c1df715582ca6edaebb8
products:
  - Consumer Goods
---
# Visit Planning Accounts

Output representation of the customer accounts eligible for visit planning.

## JSON Example

```
{
  "records": [
    {
      "accountId": "001xx000003GadmAAC",
      "computedFields": {
        "Account.Name": "Corner Store #12",
        "Account.BillingCity": "Austin"
      }
    }
  ],
  "totalSize": 1,
  "responseStatus": "SUCCESS",
  "responseMessage": ""
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`records`|[Visit Planning Account Details](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_visit_planning_account_details.md)[]|Up to 2,000 matching accounts.|68.0|
|`totalSize`|Integer|Total matching accounts before truncation.|68.0|
|`responseStatus`|String|Response status: SUCCESS or ERROR.|68.0|
|`responseMessage`|String|Response message with details if applicable.|68.0|
