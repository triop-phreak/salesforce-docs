---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 995b0acb0cadb7b23e4dba3034e623ad4014da0f40a6e49444d769c26c110e5b
title: Eligible Budgets (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/resources/connect-resources-eligible-budgets.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-resources-eligible-budgets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 768c5ac8d78ef4f944029a0c37f923b138767329570e74c8a2073293e10eef6e
products:
  - Life Sciences
---

# Eligible Budgets (GET)

Get the budgets that are eligible for a managed event, including the available amount and the column metadata used to display them.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}

## Special Access Rules

The user must have the IndustriesLSC4CE user permission.



## Resource



```nolang
/connect/life-sciences/commercial/managed-events/${mngEventId}/eligible-budgets
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/life-sciences/commercial/managed-events/1PO000000000001AAA/eligible-budgets
```

## Available Version

69.0

## HTTP Methods

GET

## Path Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|---|---|---|---|---|
|`mngEventId`|String|The ID of the managed event. The ID starts with 1PO.|Required|69.0|

## Response Body for GET

[Eligible Budgets](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/responses/connect-responses-eligible-budgets.md)
