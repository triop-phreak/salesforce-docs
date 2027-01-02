---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 064231b7ae8b8c6602424d15324979cbb42a997ae7f7f182c2831c4915988007
title: Suspend Resume Billing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-suspend-resume-billing-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-suspend-resume-billing-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8be330e561504319e21538e439c51c73ade04b03be6d45ac9edd8ae64460b03
products:
  - Revenue Cloud
---

# Suspend Resume Billing

Output representation of the list of accounts and billing schedule groups, which are suspended or resumed for billing operations.

## JSON Example


```nolang
{
    "result":{
        {
            "referenceId": "001DU000001o2UwYAI",
            "success": true,
            "errorcode": null,
            "errorMessage":null
        },
        {
            "referenceId": "001DU000001o2UuYAI",
            "success": false,
            "errorcode": "INVALID_API_INPUT",
            "errorMessage":"Billing is already suspended for 9Wsxx000000006TCAQ."
        }
    }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`result`|[Suspend Resume Billing Object](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-suspend-resume-billing-entity-output.md)[]|Details of the accounts or billing schedule groups that the suspend or resume billing request is initiated for.|Big, 63.0|63.0|

