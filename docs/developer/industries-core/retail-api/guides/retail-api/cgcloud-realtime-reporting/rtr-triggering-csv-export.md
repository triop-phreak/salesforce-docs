---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23d48b2a5dc38902b6093c4c203c0e285d3f4528bc1858dac7cc640dbfb7ebfd
title: Triggering CSV Export
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/rtr-triggering-csv-export.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/rtr-triggering-csv-export.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 847dcabc10394a3d081a311dc0b160746d349b9ba9d02652cf329ff2e1effeb6
products:
  - Consumer Goods
---

# Triggering CSV Export

This Apex call expects the mandatory values of the business year, the actual name of the RTR report config record, and the sales org that must be exported.

You can trigger the CSV export by making an Apex call. A maximum of 2000 exports can be triggered in a day. Account Plan measure exports include data from weekly account and promotion writebacks. For promotion writebacks, if a product moves to a new category and promotions reference both the old and new categories, the export shows separate rows for each category for the same product and measure code.

## Sample Apex Request


```nolang

<namespace>.OffPlatformCallout request = new 
<namespace>.OffPlatformCallout('SCHEDULE_RTR_EXPORT','0001');
Map<String, Object> data = new Map<String, Object>();
data.put('metaname','ReportData0001');
data.put('salesorg', '0001');
data.put('businessyear',2022);

String requestBodyContent = JSON.serialize(data, true);
Map<String, String> params = new Map<String, String>();

<namespace>.OffPlatformCalloutResponse response = request.execute(<namespace>.TransactionHandler.getTransactionIdentifier(), params, requestBodyContent);
System.debug(response);
```

## Sample Response

The response contains a unique identifier for this export in JSON format. This GUID is needed in the subsequent calls.


```nolang
{
  "csvGuid": "94f49a3f-37bc-4794-8051-123456789"
}
```

