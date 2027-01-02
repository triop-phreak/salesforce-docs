---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d82d30c894626c05fa933f479a45e5cb600cefb067c983f2a6eb415e822d909d
title: Get Catalog Details Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/invocable-actions/actions-obj-get-catalog-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-get-catalog-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5eaddafe777346582f706d76c2bb6de0005e4dee70ff85a4ee82f28d001fef4e
products:
  - Revenue Cloud
---

# Get Catalog Details Action

Get details of a catalog record.

This action is available in API version 64.0 and later.

You can invoke this action via Apex and Flows only.

## Special Access Rules

The Get Catalog Details action is available in Enterprise, Unlimited, and Developer Editions where Product Discovery is enabled.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`catalogId`|string|Required. ID of the catalog record.|
|`correlationId`|string|Unique identifier attached to requests and messages, enabling reference to a specific transaction or event chain.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`apiStatusOutputRepresentation`|Apex-defined|An Apex [`runtime_industries_cpq.ApiStatusRepresentation`](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_runtime_industries_cpq_ApiStatusRepresentation.htm) record that contains the status of the request, including the status code and message.|
|`catalogDetailsResult`|Apex-defined|Details of the catalog record.|
|`correlationId`|string|Unique identifier attached to requests and messages, allowing reference to a specific transaction or event chain.|

## Example

Here's a sample input to call this invocable action from Apex code.


```nolang
Invocable.Action action = Invocable.Action.createStandardAction('getCatalogDetails');

action.setInvocationParameter('correlationId', '9cbb9650-48c5-11ed-96d1-0afcf185843b');
action.setInvocationParameter('catalogId', '0ZSZ6000000CtXYOA0');

List<Invocable.Action.Result> results = action.invoke();
System.debug('Catalog Details Action + '+results);
```

Here's a sample response when you call this action.


```nolang
[
  {
    "actionName": "getCatalogDetails",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "apiStatusOutputRepresentation": {
        "statusMessage": null,
        "statusCode": "FetchedDetailsSuccessfully",
        "messages": []
      },
      "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b",
      "catalogDetailsResult": {
        "status": null,
        "numberOfCategories": 2,
        "name": "Hardware Catalog",
        "id": "0ZSZ6000000CtXYOA0",
        "effectiveStartDate": null,
        "effectiveEndDate": null,
        "description": "Hardware Catalog Desc",
        "customFields": null,
        "catalogType": "Sales",
        "catalogCode": "HC"
      }
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

