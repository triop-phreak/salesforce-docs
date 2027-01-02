---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0303fd004380a059d597308ac02fa2c3f3e548173e6db57f8c804a704096d547
title: Resume Billing (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-resume-billing.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-resume-billing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6db3da92c040c752164948b54c76831faa405264d375e8ed668c78f185f60c72
products:
  - Revenue Cloud
---

# Resume Billing (POST)

Resume billing for billing schedule groups or an account that’s currently on hold.

## Resource


```nolang
/commerce/invoicing/actions/resume-billing
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/actions/resume-billing
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
    "referenceIds":
    [
        {
          "referenceId": "001DU000001o2UwYAI",
          "resumeDate": "2024-11-27"
        }
    ]
 
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`referenceIds`|[Resume Billing Object Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-resume-billing-entity-input.md)[]|Input representation of the account or billing schedule group IDs to resume the billing operation for.|Required|63.0|

## Response Body for POST

[Suspend Resume Billing](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-suspend-resume-billing-output.md)

