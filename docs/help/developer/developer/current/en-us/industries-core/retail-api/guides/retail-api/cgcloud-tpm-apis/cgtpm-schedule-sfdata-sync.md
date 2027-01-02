---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fc4c816482e6183cfe9ea4f3ed585d35a2a8b4a538ad734b1a1900b88a3f5ad
title: Schedule SF Data Sync
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-schedule-sfdata-sync.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-sfdata-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd11b6297e95e161a3a9b82755aa11efc74c0411dab5e9bc9555b60f2a80ef7a
products:
  - Consumer Goods
---

# Schedule SF Data Sync

Schedules a data sync from Salesforce to the off-platform database.

SF Data Sync is an off-platform framework component that enables down-sync and up-sync of objects from a Salesforce org to the CG Cloud Processing Services database. For more information on SF Data Sync, see [Sync Data with CG Cloud Processing Services](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_sync_data_overview.htm&type=5).

**note:** SF Data Sync is a data synchronization endpoint (not a batch calculation endpoint). The jobThreads parameter is not effective for this endpoint.

## Resource


```nolang
SCHEDULE_SFDATA_SYNC
```

## Available version

55.0

## Apex Request Example


```apex
String endpointName = 'SCHEDULE_SFDATA_SYNC';
// Below is the list of all allowed SF Objects which can be synced but is not mandatory to sync all objects.
// We can have only one or two items from  the list below
List<String> synchronizableObjects = new List<String> {
    'cgcloud__Account_Extension__c',
    'cgcloud__Account_Product_Profile__c',
    'cgcloud__Account_Trade_Org_Hierarchy__c',
    'cgcloud__Custom_Calendar__c',
    'cgcloud__Custom_Period__c',
    'cgcloud__Business_Year__c',
    'cgcloud__KPI_Map__c',
    'cgcloud__Product_Category_Share__c',
    'Product2',
    'cgcloud__Product_Hierarchy__c',
    'cgcloud__Product_Part__c',
    'cgcloud__Promotion_Template__c',
    'cgcloud__Sales_Organization__c',
    'cgcloud__System_Setting__c',
    'cgcloud__Week_Day_Share_Profile__c',
    'cgcloud__Condition_Search_Group__c',
    'cgcloud__Condition_Search_Rule__c'
};
<namespace>.OffPlatformCallout request = new <namespace>.OffPlatformCallout(endpointName, '9999');
Map<String, Object> requestBody = new Map<String, Object>{
    'command' => 'SYNC', //Allowed values: SYNC | RE_SYNC => means Delta or Full synchronization
    'trackedObjectApiNames' => synchronizableObjects // Optional property: If this 'trackedObjectApiNames' property is not not sent, all objects are synced/re-synced
};
<namespace>.OffplatformCalloutResponse response = request.execute(
    <namespace>.TransactionHandler.getTransactionIdentifier(),
    null,
    JSON.serialize(requestBody)
);
if (response.status != 200) {
    // Handle errors
}
```

