---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 582fd480143ab9f88c0a11ecf9c7ad1a3bcc98df466e8a18deff624bf536b5f7
title: Insurance Sales Transaction Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-s-t-i-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-i-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f29827ca8b4da84105d93a08fa83ffe31ef167774fa3ababbdda53e78b8ef0d2
products:
  - Insurance
---

# Insurance Sales Transaction Item

Output representation for the insurance sales transaction item.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`childNodes`|[Insurance Sales Transaction Item](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-i-output.md)[]|List of child sales transaction items.|Small, 66.0|66.0|
|`fields`|Map\<String, Object>|A key-value map that represents sales transaction item record.|Small, 66.0|66.0|
|`salesTransactionItemAttributes`|[Insurance Sales Transaction Item Attribute](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-i-a-output.md)[]|List of dynamic attributes of the sales transaction item in key-value pairs.|Small, 66.0|66.0|
|`salesTransactionItemClauses`|[Insurance Sales Transaction Item Clause](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-i-clause-output.md)[]|List of clauses of the sales transaction item in key-value pairs.|Small, 66.0|66.0|
|`salesTransactionItemRelatedObjects`|[Insurance Sales Transaction Item Related Object](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-i-r-o-output.md)[]|List of related objects of the sales transaction item in key-value pairs.|Small, 66.0|66.0|
|`salesTransactionItemRelationships`|[Insurance Sales Transaction Item Relationship](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-i-relationship-output.md)[]|List of records that represent the relationship between the sales transaction items.|Small, 66.0|66.0|
|`salesTransactionItemTaxes`|[Insurance Sales Transaction Item Tax](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-i-tax-output.md)[]|List of tax records of the sales transaction items.|Small, 66.0|66.0|

