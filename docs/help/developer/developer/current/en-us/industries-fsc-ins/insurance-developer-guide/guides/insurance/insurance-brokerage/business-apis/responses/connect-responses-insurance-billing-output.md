---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9ce4c200b31dbed5b691b3b8e98da3559f41a1e5283c34609a9e05050b79db2
title: Insurance Billing Schedules Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-billing-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-billing-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5361006316606b3e6ae013af923d6b7e524f2e900d0ae6cbf724641309341b36
products:
  - Insurance
---

# Insurance Billing Schedules Response

Details of the billing schedule creation results.

## JSON Example


```nolang
{
  "errors": [],
  "message": "Billing schedules created successfully."
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response []](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors that are encountered during the billing process.|Small, 66.0|66.0|
|`message`|String|Text message of the API request.|Small, 66.0|66.0|

