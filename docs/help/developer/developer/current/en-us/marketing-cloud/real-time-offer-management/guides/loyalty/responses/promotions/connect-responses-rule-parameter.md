---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39a8f9aaa1df8944b8166e69fc2bd3be4e847df2b83e58793427af9a5f989ed2
title: Rule Parameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-rule-parameter.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-rule-parameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6b5bb4b51261a3286ea0c7aea92583611eaab1d6d01976cb89d28b6d6ae0890
products:
  - Marketing
---

# Rule Parameter

Output representation of the details of a promotion rule parameter.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`aggregate​Function`|String|The aggregate function that's used in the rule parameter.|Small, 61.0|61.0|
|`contextTag`|String|The context tag that is used in the rule parameter. The context tag belongs to the context definition associated with the promotion's rule library.|Small, 61.0|61.0|
|`dataType`|String|The data type of the rule parameter.|Small, 61.0|61.0|
|`decimalPlaces`|Integer|The number of decimal places supported by a numeric type rule parameter.|Small, 61.0|61.0|
|`groupBy​ContextTag`|String|The customer activity inputs are grouped by the context tag.|Small, 61.0|61.0|
|`hasContext​TagMapping`|Boolean|Indicates whether the context tag has a corresponding context tag mapping. The context mapping is available in the active version of the rule library associated with the promotion.|Small, 61.0|61.0|
|`isCollection`|Boolean|Indicates whether the parameter stores a list of comma-seperated values.|Small, 61.0|61.0|
|`isInput`|Boolean|Indicates whether the parameter stores a value that's used to process the rule.|Small, 61.0|61.0|
|`isOutput`|Boolean|Indicates whether the parameter stores a value that's provided after the rule is processed.|Small, 61.0|61.0|
|`name`|String|The name of the parameter associated with the rule.|Small, 61.0|61.0|
|`related​FilterCriteria​Name`|String|The name of the rule filter criteria that's associated with the rule parameter.|Small, 61.0|61.0|
|`type`|String|The type of rule parameter.|Small, 61.0|61.0|
|`value`|String|The value of the rule parameter.|Small, 61.0|61.0|

