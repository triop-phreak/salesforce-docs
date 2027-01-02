---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87e6e0d20ee2964cfecd009bfb6388bbdaf7b650c1a70dc4b664c3a057f1f8ba
title: Schedule Global Account Product List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-schedule-global-account-prod-list.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-global-account-prod-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32a499779e7a45c849432fa74dd0e62d213f6068579291ef1b9d2f58c19f85e1
products:
  - Consumer Goods
---

# Schedule Global Account Product List

Schedules a job to update the global account product list.

Soft limits:

-   Maximum number of accounts based on AccountLoaderMaxNumberOfAccounts. Default value is 1000.

**note:** The jobthreads value of 1 is intentional for this endpoint and should remain unchanged.

## Resource


```nolang
SCHEDULE_GLOBAL_ACCOUNT_PRODUCT_LIST
```

## Available version

55.0

## Apex Request Example


```apex
// Logical endpoint name
String endpointName = 'SCHEDULE_GLOBAL_ACCOUNT_PRODUCT_LIST';
// name of the salesorg for which the API must be scheduled
String salesOrg = '0001';
<namespace>.OffplatformCallout callout = new <namespace>.OffplatformCallout(endpointName, salesOrg);
// Log Transaction Id
String txId = <namespace>.TransactionHandler.getTransactionIdentifier();
// Account Id for which the products in the global apl should be retrieved
Id accountId = '001B000001Q48yMIAR'; // Kroger Atlanta
Map<String, String> urlParameters = new Map<String,String>();
Map<String, Object> payloadParams = new Map<String, Object>();
payloadParams.put('jobname', 'GlobalAPLUpdate');
payloadParams.put('salesorg', salesOrg);
payloadParams.put('accountids', new List<Id>{accountId}); // up to 1000 accounts
payloadParams.put('refreshaccountproductlist', false); // add only new products or recalculate completely
payloadParams.put('batchchain', 'TPM_Calculation_Chain_<timestamp>');
payloadParams.put('jobthreads',  1);
String payload = JSON.serialize(payloadParams);
<namespace>.OffplatformCalloutResponse response = callout.execute(txId, urlParameters, payload);
if (response.status != 200) {
   // Handle error and return error info to caller
}
```

