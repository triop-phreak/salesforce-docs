---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ccd9a78d8536ce8377fd9e981016cf1c5abccb3d4a64f77634d874f13ef717e
title: Get Catalogs Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/invocable-actions/actions-obj-get-catalogs.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-get-catalogs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 719a89e73163135c2a7e52aa49a5936c3536501b6c54bac08ff91bdcb6b6ecec
products:
  - Revenue Cloud
---

# Get Catalogs Action

Get a list of catalog records.

This action is available in API version 64.0 and later.

You can invoke this action via Apex and Flows only.

## Special Access Rules

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordLimit`|integer|Number of catalog records to get. The minimum is 1, the maximum is 100, and the default is 100.|
|`recordOffset`|integer|Number of catalog records to skip in the request. The default is 0.|
|`correlationId`|string|Unique identifier for tracking requests and messages, allowing reference to a specific transaction or event chain.|
|`orderBy`|string|Sort records in ascending or descending order.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`resultCatalogList`|Apex-defined|List of filtered catalog records. See [CatalogOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_runtime_industries_cpq_CatalogOutputRepresentation.htm).|
|`apiStatusOutputRepresentation`|Apex-defined|An Apex [`runtime_industries_cpq.ApiStatusRepresentation`](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_class_runtime_industries_cpq_ApiStatusRepresentation.htm) record that contains the status of the request, including the status code and message.|
|`recordLimit`|integer|Number of catalog records to show per page.|
|`resultListCount`|integer|Number of catalog records in the result.|
|`correlationId`|string|Unique identifier for tracking requests and messages, allowing reference to a specific transaction or event chain.|
|`recordOffset`|integer|Number of catalog records to skip in the request. The default is 0.|

## Example

**POST**

Here's a sample input to call this invocable action from Apex code.


```nolang
Invocable.Action action = Invocable.Action.createStandardAction('getCatalogs');

action.setInvocationParameter('correlationId', '9cbb9650-48c5-11ed-96d1-0afcf185843b');
action.setInvocationParameter('recordLimit', 1);
action.setInvocationParameter('recordOffset', 1);
String[] sortOrder = new String[]{'Name:ASC'};
action.setInvocationParameter('orderBy', sortOrder);

List<Invocable.Action.Result> results = action.invoke();
System.debug('Catalog List Action + '+results);
```

Here's a sample response when you call this action.


```nolang
[
  {
    "actionName": "getCatalogs",
    "errors": null,
    "invocationId": null,
    "isSuccess": true,
    "outcome": null,
    "outputValues": {
      "resultListCount": 2,
      "apiStatusOutputRepresentation": {
        "statusMessage": null,
        "statusCode": "FetchedDetailsSuccessfully",
        "messages": []
      },
      "resultCatalogList": [
        {
          "status": null,
          "numberOfCategories": 2,
          "name": "Hardware Catalog",
          "id": "0ZSZ6000000CtXYOA0",
          "effectiveStartDate": null,
          "effectiveEndDate": null,
          "description": "Hardware Catalog Desc",
          "customFields": [],
          "catalogType": "Sales",
          "catalogCode": "HC"
        }
      ],
      "correlationId": "9cbb9650-48c5-11ed-96d1-0afcf185843b",
      "recordOffset": 0,
      "recordLimit": 1
    },
    "sortOrder": -1,
    "version": 1
  }
]
```

