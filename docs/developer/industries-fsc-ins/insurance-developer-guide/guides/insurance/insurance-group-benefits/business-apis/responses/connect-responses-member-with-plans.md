---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12772f6afad0e8569ab2697c2c65ad730eaf64716e98deeb37b571e205de38f8
title: Member With Plans Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-member-with-plans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-member-with-plans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 047a47ca583b08839a16a3d55532a5541f8477c668887b8f6427d117c0bde0c7
products:
  - Insurance
---

# Member With Plans Details

Details for one group census member that was created or updated, including the member ID, associated plan IDs, and any member-level errors.

## JSON Example


```nolang
{
  "errors": [],
  "memberId": "0r6xx000000001aEAA",
  "memberPlans": [
    "0r8xx000000004kEAA",
    "0r8xx000000005lEAA"
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|Details about the errors that occurred while creating or updating the member or the member's plans.|Big, 68.0|68.0|
|`memberId`|String|ID of the group census member that was created or updated.|Big, 68.0|68.0|
|`memberPlans`|String[]|List of insurance plan IDs associated with the member.|Big, 68.0|68.0|

