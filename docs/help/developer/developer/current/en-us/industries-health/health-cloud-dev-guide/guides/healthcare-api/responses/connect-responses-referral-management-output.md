---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c5dffb90b767c2c4d16e27b9d5f8d28a17dee4e46601e33d34aad1f099d9cef
title: Referral Management Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-referral-management-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-referral-management-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c752ed191e98c675fcf56b8808d7e196243b8db350b34468582e258dbb5319c6
products:
  - Health
---

# Referral Management Output

Output representation of the request to create a patient referral.

## JSON example


```nolang
{
   "error":null,
   "referralIds":[
      "0lvxx00004000001AAB",
      "0bhxx00008000001CAD"
   ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Error Response](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-error-output.md)|Error details when the request fails.|Small, 59.0|59.0|
|`referralsIds`|String[]|IDs of the created patient referral records.|Small, 59.0|59.0|

