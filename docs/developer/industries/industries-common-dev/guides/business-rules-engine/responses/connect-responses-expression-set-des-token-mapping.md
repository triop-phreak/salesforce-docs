---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 365ad0477e1917bba3c4eb271bf6f275f57d666c863368f765cd8b2561ac9a20
title: Expression Set DES Token Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-des-token-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-des-token-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee452f2e67543ffec257402a8a7c14bf52f18832b85607d990107122ae024170
products:
  - Industry Solutions
---

# Expression Set DES Token Mapping

Output representation of the DES token mapping in an expression set version step.

## JSON Example



```nolang
"passedMessageTokenMappings": [
{
"expressionSetMessageToken": "price",
"resourceReference": "DM1__Price"
}
],
"failedMessageTokenMappings": [
{
"expressionSetMessageToken": "model",
"resourceReference": "Model"
}
],

"noResultTokenMappings": [
{
"expressionSetMessageToken": "year",
"resourceReference": "Year"
}
]
```

## Properties

| Name                         | Type   | Description                                                                                              | Filter Group and Version | Available Version |
| ---------------------------- | ------ | -------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `resource​Reference`         | String | Name of the expression set resource that’s mapped to a token, such as Variable, Constant, or FiledAlias. | Small, 59.0              | 59.0              |
| `expressionSet​MessageToken` | String | Name of the explainability message template token.                                                       | Small, 59.0              | 59.0              |
