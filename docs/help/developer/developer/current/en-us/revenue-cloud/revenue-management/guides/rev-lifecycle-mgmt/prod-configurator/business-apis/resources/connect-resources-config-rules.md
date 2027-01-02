---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f82f9613eb6ef839131b1eb5b8f239572a0029a33955727f152fc30ad6358a71
title: Config Rules (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/resources/connect-resources-config-rules.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-config-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2973b2038f1b86f6ee2b3193491815d09568c576ec8df841c5661891fa415d46
products:
  - Revenue Cloud
---

# Config Rules (POST)

Run rules for a specific quote or order based on a context ID or transaction ID.

## Resource


```nolang
/revenue/product-configurator/rules/actions/execute
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v67.0/revenue/product-configurator/rules/actions/execute
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
  "transactionContextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
  "transactionId": "0Q0DU0000005tJh0AI",
  "ruleOptions": {
    "isUpdateContextRequired": false
  }
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`ruleOptions`|[Config Rule Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-config-rule-options-input.md)[]|Details of the options to run specific steps in rules.|Optional|67.0|
|`transactionContextId`|String|ID of the sales transaction context instance.|Required if the `transactionId` property isn’t specified.|67.0|
|`transactionId`|String|ID of the quote or order.|Required if the `transactionContextId` property isn’t specified.|67.0|

## Response Body for POST

[Configuration Rule Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-config-rule-output.md)

