---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 597707aea0bd87574ecc075e29c167acc0340adc4f1bb4a9484a693ffe32873c
title: Common Error Codes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-common-error-codes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-common-error-codes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8be5489a564736df8d30b60ec545d12522e03fbd041788e2a16b28f8bcb93581
products:
  - Insurance
---

# Common Error Codes

Contains the error codes and error code messages that are applicable to all Insurance APIs across all Insurance families.

|Error Code|HTTP Response Code|Message|
|----------|------------------|-------|
|`SF-0001-0001`|400|Specify a context ID of type {expectedContextType}.|
|`SF-0001-0002`|400|The {dateField1} must be after the {dateField2}.|
|`SF-0001-0003`|400|Specify a date in yyyy-MM-dd format.|
|`SF-0001-0004`|400|Specify an input for {inputField}.|
|`SF-0001-0005`|400|Specify a valid input for {inputField}.|
|`SF-0001-0006`|400|Specify a valid context ID.|
|`SF-0001-0007`|400|Your input is invalid. Specify a valid payload and try again.|
|`SF-0001-0008`|400|Specify the default picklist value for an attribute in {entity} and try again.|
|`SF-0001-0009`|400|Something went wrong. Check the following error and try again: {errorMessage}. If the issue persists, contact your Salesforce admin for help.|
|`SF-0001-0010`|400|An internal error has occurred. Contact your Salesforce admin for help.|
|`SF-0001-0011`|400|Looks like you don't have access to {operation} this {entity}. Your Salesforce admin can help with that.|
|`SF-0001-0012`|400|Field Excluded From Update. Error {errorMessage}|
|`SF-0001-0013`|400|{errorMessage}. Check field names are correct and user has access to the specified fields|

