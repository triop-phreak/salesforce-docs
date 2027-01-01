---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b14639a0755d358c525339aa581af69b6ca35bbb4038f134e5c9e7cbe7173e2
title: Trigger Exports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_trigger_exports.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_trigger_exports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83c7be6ad4c58ab633c0910d8ea33cdc07c305857b902fa66330286bbd29f838
description: You can trigger the export by making an Apex call.
products:
  - Consumer Goods
release: "264"
---
# Trigger Exports

You can trigger the export by making an Apex call.

## Promotion Measures Export

To trigger a Data 360 export of promotion measures for sales organization 0001, use this Apex code.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Replace <NAMESPACE>,<METADATA\_INTERNAL\_NAME>, and <SALES\_ORG\_NAME> with values specific to your org.

**Sample Apex Request**

```
//---------Promotion Measure Export ------------
List<String> dataSourceList = new List<String>();
Map<String, String> params = new Map<String, String>();
<NAMESPACE>.OffPlatformCalloutResponse response;
dataSourceList.clear();
dataSourceList.add('<METADATA_INTERNAL_NAME>'); // example: DCTest1
for(Integer i = 0; i < dataSourceList.size(); i++) {
 String dataSourceName = dataSourceList[i];
 Map<String, Object> data = new Map<String, Object>();
 data.put('metaname',dataSourceName);
 data.put('salesorg','<SALES_ORG_NAME>'); // example '0001'
 data.put('object', 'promotionmeasures');

 String requestBodyContent = JSON.serialize(data, true);
 <NAMESPACE>.OffPlatformCallout request = new <NAMESPACE>.OffPlatformCallout('SCHEDULE_RTR_EXPORT', <SALES_ORG_NAME>); // example '0001'
 response = request.execute(<NAMESPACE>.TransactionHandler.getTransactionIdentifier(), params, requestBodyContent);
 System.debug('dataSource Config:' + dataSourceName);
 System.debug('execution information:' + response);
}
// -------End-----------
```

**Sample Response**

The response contains a unique identifier for this export in JSON format. This GUID is needed in the subsequent calls.

## Account Plan Measures Export

To trigger a Data 360 export of account plan measures for sales organization 0001, use this Apex code.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Replace <NAMESPACE>,<METADATA\_INTERNAL\_NAME>, and <SALES\_ORG\_NAME> with values specific to your org.

**Sample Apex Request**

```
/ ---------Accountplan measure export ------
List<String> dataSourceList = new List<String>();
Map<String, String> params = new Map<String, String>();
<NAMESPACE>.OffPlatformCalloutResponse response;
dataSourceList.clear();
dataSourceList.add('<METADATA_INTERNAL_NAME>'); // example DCAccountPlanTest
for(Integer i = 0; i < dataSourceList.size(); i++) {
 String dataSourceName = dataSourceList[i];
 Map<String, Object> data = new Map<String, Object>();
 data.put('metaname',dataSourceName);
 data.put('salesorg', '<SALES_ORG_NAME>'); // Example '0001'
 data.put('object', 'accountplanmeasures');

 String requestBodyContent = JSON.serialize(data, true);
 <NAMESPACE>.OffPlatformCallout request = new <NAMESPACE>.OffPlatformCallout('SCHEDULE_RTR_EXPORT','<SALES_ORG_NAME>'); // Example '0001'
 response = request.execute(<NAMESPACE>.TransactionHandler.getTransactionIdentifier(), params, requestBodyContent);
 System.debug('dataSource Config:' + dataSourceName);
 System.debug('execution information:' + response);
}
//-------------------------End------------------

```

**Sample Response**

The response contains a unique identifier for this export in JSON format. This GUID is needed in the subsequent calls.