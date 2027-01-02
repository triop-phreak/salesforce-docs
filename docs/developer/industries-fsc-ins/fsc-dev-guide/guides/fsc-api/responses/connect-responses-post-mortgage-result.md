---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 875c931e3ea6421a406b3393b178d0914940a056b858dac5a1714dc2ca28ed54
title: Mortgage Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-post-mortgage-result.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-post-mortgage-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55e048379e1bb3ebb9af837793593462b95387665d9ca55c2a02e204bf7b5e95
products:
  - Financial Services
---

# Mortgage Result

Represents the result of the POST or PATCH method.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`assets`|[Asset Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-mortgage-asset-result.md)[]|Represents details about the borrower's and co-borrower's current personal and real property.|Big, 48.0|48.0|
|`borrowers`|[Borrower Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-result.md)[]|Represents details about the borrowers and co-borrowers.|Big, 48.0|48.0|
|`externalId`|String|Identifier assigned to imported title holder data by external data sourceif applicable).|Small, 48.0|48.0|
|`financials`|[Financial Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-mortgage-financial-result.md)[]|Represents transaction details for a loan application.|Big, 48.0|48.0|
|`id`|String|ID of the loan application.|Small, 48.0|48.0|
|`liabilities`|[Liability Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-mortgage-liability-result.md)[]|Represents details about the borrower and co-borrower current liabilities.|Big, 48.0|48.0|
|`properties`|[Property Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-mortgage-property-result.md)[]|Represents details of the property the loan application finances.|Big, 48.0|48.0|
|`titleHolders`|[Title Holder Result](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-mortgage-title-holder-result.md)[]|Represents details of borrowers who are applying to hold title to the property the loan application finances.|Big, 48.0|48.0|

