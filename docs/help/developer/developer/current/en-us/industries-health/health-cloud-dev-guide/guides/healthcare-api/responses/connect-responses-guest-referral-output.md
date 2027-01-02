---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1e1a3ea082dd951e2cc20800499c32fb68f7db9b065f0ee9e3941f2c1a4a288
title: Guest Referral Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-guest-referral-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-guest-referral-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 385daf6e16354b15eabca1c311f9feb9f83cfcf18abdb6bd4c50e733c09872fb
products:
  - Health
---

# Guest Referral Output

Output representation of the request to create a guest referral.

## JSON example


```nolang
{
   "error":null,
   "token":"0lvxx00004000001AAB"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Error Response](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-responses-error-output.md)|Error details when the request fails.|Small, 60.0|60.0|
|`token`|String|Encrypted value of the Clinical Service Request ID, Organization ID, and User ID in this format: `ReferralId:OrgId:UserId`. <br/>The encrypted ID is required to link files to the created Clinical Service Request record.|Small, 60.0|60.0|

