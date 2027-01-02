---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55e3bcf49084dace7cc855d8a35e36fa3da2fffe977155557daed0453c6eff9c
title: Borrower Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-borrower-result.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cb95d81d3e5557bc6250c40bdba00de7f72a39b21449597e477556b0332c477
products:
  - Financial Services
---

# Borrower Result

Borrower result of the POST or PATCH request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`addresses`|[Borrower Address Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-address-result.md)[]|Borrower’s addresses.|Big, 48.0|48.0|
|`declarations`|[Borrower Declaration Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-declaration-result.md)[]|Borrower’s declarations.|Big, 48.0|48.0|
|`employments`|[Borrower employment Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-employment-result.md)[]|Borrower’s employments.|Big, 48.0|48.0|
|`externalId`|String|ID that uniquely identifies imported data in an external data source (if applicable).|Small, 48.0|48.0|
|`id`|String|ID of the orrower.|Small, 48.0|48.0|
|`incomes`|[Borrower Income Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-income-result.md)[]|Borrower’s incomes.|Big, 48.0|48.0|

