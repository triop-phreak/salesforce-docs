---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6aba97e796a3d5b7a11447ed0f72e9cb973e23cf8c1142614b0bc63320f36c0
title: Verify Policy Coverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-verify-policy-coverage.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-verify-policy-coverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 461ec4b126cf2cbf057e8425e14d72c54458a1aa49fee987093b8acc06a5fe17
products:
  - Insurance
---

# Verify Policy Coverage

Output representation of a policy coverage's applicability for a specified loss date under an insurance policy.

## JSON Example


```nolang
{
  "isSuccess": true,
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.md)[]|List of errors, including detailed information about each one.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the policy coverage is valid for the date on which the incident occurred (`true`) or not (`false`).|Big, 65.0|65.0|

