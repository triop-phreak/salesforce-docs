---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c8a2447ba257b8c9a43c72e012f6f6e3d8215d51be30b950484a8fce63ec8f1
title: Get Global Account Product List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-get-global-account-prod-list.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-get-global-account-prod-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1e6a0094c39160134a02a9d4ed39914aa950d5b7a95bb71be19ca41f1de7f97
products:
  - Consumer Goods
---

# Get Global Account Product List

Retrieves the account products from the global account product list based on the volumes and measures for the customer for the account.

A product is included in a global list if one of these criteria is met.

-   Volume or condition record exists for the product.
-   The product is included in a promotion that's created for the customer.

## Resource


```nolang
GET_GLOBAL_ACCOUNT_PRODUCT_LIST
```

## Available version

55.0

## Request Parameters

|Name|Type|Description|Required or Optional|
|----|----|-----------|--------------------|
|`accountId`|String|ID of the account record from Salesforce.|Required|

## Apex Request Example


```apex
// Logical endpoint name
String endpointName = 'GET_GLOBAL_ACCOUNT_PRODUCT_LIST';
// name of the salesorg for which the API must be scheduled
String salesOrg = '0001';
<namespace>.OffplatformCallout callout = new <namespace>.OffplatformCallout(endpointName, salesOrg);
// Log Transaction Id
String txId = <namespace>.TransactionHandler.getTransactionIdentifier();
// Account Id for which the products in the global apl should be retrieved
Id accountId = '001B000001Q48yMIAR'; // Kroger Atlanta
Map<String, String> urlParameters = new Map<String,String>();
urlParameters.put('accountid', accountId);
String payload = null;
<namespace>.OffplatformCalloutResponse response = callout.execute(txId, urlParameters, payload);
if (response.status != 200) {
   // Handle error and return error info to caller
} 
// Fetch the list from the response
Set<Id> accountproducts = new Set<Id>();
String aplListString = (String) response.Result;
if (!String.isEmpty(aplListString)) {
    Map<String, Object> mapAccountProductList = (Map<String, Object>) JSON.deserializeUntyped(
        aplListString
    );
    List<Object> listAccountProductListIds = (List<Object>) mapAccountProductList.get(
    'accountproducts'
    );
    for (Object obj : listAccountProductListIds) {
    accountproducts.add((Id) obj);
    }
}
```

