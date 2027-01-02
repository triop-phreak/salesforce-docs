---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0956cfb9f9889fbfbaeda1de39e029215fd16cacd699606cf3ce02227cab3f20
title: Expression
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-expression.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-expression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd1ebac47753e17e8345ebf8125db8cfbaec333780b69b9c9ea92f23a4a17891
products:
  - Loyalty Management
---

# Expression

Output representation of the expression.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`expression`|String|The name of an expression.|Small, 55.0|55.0|
|`expressionValue`|[Expression Value](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-expression-value.md)|The values of an expression.|Small, 55.0|55.0|
|`parameterValues`|Map\<String, [Expression Value](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-expression-value.md)>|The list of parameter values provided for an expression.|Small, 55.0|55.0|
|`resolvedExpression`|String|The resolved fields and values of an expression.|Small, 55.0|55.0|

