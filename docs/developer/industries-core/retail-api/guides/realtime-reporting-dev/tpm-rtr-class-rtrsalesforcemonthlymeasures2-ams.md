---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed167d53769bd52906afc1c88d6e6f65936b1fe2150a62f5b32aba5f40c61e92
title: TPM_RTRSalesforceMonthlyMeasures_AMS (Base Class)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/realtime-reporting-dev/tpm-rtr-class-rtrsalesforcemonthlymeasures2-ams.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-rtr-class-rtrsalesforcemonthlymeasures2-ams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 164915c689e29ab8fbcbeea8e07a1ae69e4f57cd53bf90b2815c7cc13e71b5d8
products:
  - Consumer Goods
---

# TPM_RTRSalesforceMonthlyMeasures_AMS (Base Class)

`TPM_RTRSalesforceMonthlyMeasures_AMS` is the second base class that's used for code-routing and is required to retrieve the information by a Salesforce REST endpoint `(/services/apexrest/RTRSalesforceMonthlyMeasures)`.


```nolang
@RestResource(urlMapping='/RTRSalesforceMonthlyMeasures')
global with sharing class TPM_RTRSalesforceMonthlyMeasures_AMS {
@HttpGet
global static String doGet(){
return 'Hello world!';
}
@HttpPost
global static List<TPM_RTRReportingWrapper_AMS.OutputRecord> doPost(){
RestContext.response.statuscode = 200;
```

These are the code details:

1.  The payload is received, and is then turned into an object of our wrapper class. The payload contains the KPIs that are defined in the report configuration.

    
    ```nolang
    String requestBody = RestContext.request.requestBody.toString();
    TPM_RTRReportingWrapper_AMS.InputPayload payload = (TPM_RTRReportingWrapper_AMS.InputPayload) JSON.deserialize(requestBody, TPM_RTRReportingWrapper_AMS.InputPayload.class);
    System.debug(payload);
    if(payload.error == true) {
    RestContext.response.statuscode = 500;
    return null;
    }
    ```

2.  The integration user runs the base classes, not the user who opens the report. As a result, ensure that you query an account on the payload that the user selected to retrieve the actual user's sales org.

    
    ```nolang
    //Get Sales Org of the user who initiated the report
    Account acc = [SELECT Id, cgcloud__Sales_Org__c FROM Account WHERE Id IN :payload.accountsfids LIMIT 1];
    String userSFOrg = acc.cgcloud__Sales_Org__c;
    ```

3.  Helper maps and lists are created.

    
    ```nolang
    //Helper Maps/List
    List<TPM_RTRReportingWrapper_AMS.OutputRecord> output = new List<TPM_RTRReportingWrapper_AMS.OutputRecord>();
    Map<String, TPM_RTRRouting__mdt> categoryKPIs = New Map<String, TPM_RTRRouting__mdt>();
    Map<String, TPM_RTRRouting__mdt> brandKPIs = New Map<String, TPM_RTRRouting__mdt>();
    ```

4.  The dates from the payload are converted to a workable format.

    
    ```nolang
    //Loading and transforming the dates selected in the filter
    Date inputDateBegin = Date.newInstance(payload.periodmonth.year, payload.periodmonth.start+1, 1);
    Date inputDateEnd = inputDateBegin.addMonths(payload.periodmonth.total).addDays(-1);
    ```

5.  The Apex class contains use case-specific code. Here, you can query all custom metadata records that were defined earlier and that belong to the sales org of the user. Then you can check whether the payload contains any KPIs in the custom metadata records. If it does, verify the level on which those KPIs are available and then add them to a dedicated map (category KPIs or brand KPIs map).

    
    ```nolang
    //Check against custom metadata if payload contains relevant KPIs and sort them
    For(TPM_RTRRouting__mdt kpi : [SELECT Id, KPI_Definition__c, KPI_Level__c, Fund_Template__c, Sales_Org__c FROM TPM_RTRRouting__mdt WHERE Sales_Org__c = :userSFOrg]){
    If(payload.kpis.contains(kpi.KPI_Definition__c)){
    If(kpi.KPI_Level__c == 'Category'){
    categoryKPIs.put(kpi.KPI_Definition__c, kpi);
    }
    Else If(kpi.KPI_Level__c == 'Brand'){
    brandKPIs.put(kpi.KPI_Definition__c, kpi);
    }
    }
    }
    ```

6.  You can check whether the two maps (brandKPIs and categoryKPIs) contain any values — if not, nothing happens. If they do, the actual class where all the logic happens is called and parameters such as the payload are passed.

    
    ```nolang
    //Run logic
    try{
    If(!categoryKPIs.isEmpty()){
    TPM_RTRFixedFunds_AMS.getCategory(inputDateBegin, inputDateEnd, payload, output, categoryKPIs);
    }
    If(!brandKPIs.isEmpty()){
    TPM_RTRFixedFunds_AMS.getBrand(inputDateBegin, inputDateEnd, payload, output, brandKPIs);
    }
    }
    catch(Exception ex){
    RestContext.response.statuscode = 400;
    System.debug(ex);
    }
    return output;
    }
    }
    ```


