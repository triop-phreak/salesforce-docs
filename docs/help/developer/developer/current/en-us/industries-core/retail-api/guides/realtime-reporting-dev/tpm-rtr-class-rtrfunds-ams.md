---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deb9fe097fd3e66c058905352b7ee746b61b40f7ece9e2f3cb8221f95bdf3f75
title: TPM_RTRFunds_AMS (The Logic Class)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-class-rtrfunds-ams.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-class-rtrfunds-ams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f7f6116f12e1a40f25a82af8b2dca230c6d1a82cd0fe4d64577d0bb66f6f7d3
products:
  - Consumer Goods
---

# TPM_RTRFunds_AMS (The Logic Class)

Use RTRSalesforceMonthlyMeasures as the datasource to execute the base classes by every report.

This function performs these steps:

1.  Defines a list of output record items.
2.  Retrieves the fund amounts from Salesforce data by using SOQL, depending on the use case. In this example, only funds at the category level are shown. You can use the category filter as the selection criterion. The funds are also limited to the account and time frame that's selected in the filter.
3.  For every result record, the function creates an output record and adds it to the list of results.

**Sample Code**


```nolang
global with sharing class TPM_RTRFunds_AMS{
global static List<TPM_RTRReportingWrapper_AMS.OutputRecord>
doPost(Date inputDateBegin , Date inputDateEnd,
TPM_RTRReportingWrapper_AMS.InputPayload payload) {
List<TPM_RTRReportingWrapper_AMS.OutputRecord> output =
new List<TPM_RTRReportingWrapper_AMS.OutputRecord> ();
String pdim ;
String kdim ;
String tdim ;
Double v ;
AggregateResult[] groupedResults = [SELECT cgcloud__Anchor_Product__c,
sum (cgcloud__Deposits_Approved__c ) sumValue
from cgcloud__Fund__c
WHERE cgcloud__Anchor_Product__c IN :payload.productsfids
AND cgcloud__Anchor_Account__c IN :payload.accountsfids
AND ((cgcloud__Valid_From__c <= :inputDateEnd
AND cgcloud__Valid_From__c >= :inputDateBegin)
OR (cgcloud__Valid_Thru__c <= :inputDateEnd
AND cgcloud__Valid_Thru__c >= :inputDateBegin))
group by cgcloud__Anchor_Product__c
];
for(Integer i=0; i < groupedResults.size(); i++) {
v =(Double) groupedResults[i].get('sumValue');
pdim =(String) groupedResults[i].get('cgcloud__Anchor_Product__c');
kdim = 'myFndAmount';
tdim = 'Total';
output.add(new TPM_RTRReportingWrapper_AMS.OutputRecord(pdim ,kdim, tdim, v));
}
return output;
}
}
```

