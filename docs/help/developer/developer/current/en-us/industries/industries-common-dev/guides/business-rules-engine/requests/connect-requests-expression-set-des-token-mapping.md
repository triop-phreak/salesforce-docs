---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3b3232da94f46fd6e085fe2b87ff9c0d3008a98da4e7568acedb5e390e4a4d4
title: Expression Set DES Token Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-expression-set-des-token-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-expression-set-des-token-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d2e35894c04cebc5f05d786bccb85854eddb55dae1e7ddc9ce3131ca8141b39
products:
  - Industry Solutions
---

# Expression Set DES Token Mapping Input

Input representation of the DES token mapping in an expression set version step.

## Root XML tag

`<ExpressionSetDesTokenMappingInput>`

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

"noResultMessageTokenMappings": [
{
"expressionSetMessageToken": "year",
"resourceReference": "Year"
}
]
```

## Properties

| Name                         | Type   | Description                                                                                              | Required or Optional | Available Version |
| ---------------------------- | ------ | -------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `resource​Reference`         | String | Name of the expression set resource that’s mapped to a token, such as Variable, Constant, or FiledAlias. | Required             | 59.0              |
| `expressionSet​MessageToken` | String | Name of the explainability message template token.                                                       | Required             | 59.0              |
