---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e9b7b1e333e23eb598fb0004ee84d08e917a624f2a3b3a3d6a5c58b8d44da4e
title: Schedule Rate Based Funding Calculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-schedule-rate-based-funding-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-rate-based-funding-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b3c3248e0a384901979e513fb84bf5c2fbfe28150ca201baf3ea121c4aad3c9
products:
  - Consumer Goods
---

# Schedule Rate Based Funding Calculation

Schedules a collection of Rate Based Funding (RBF) Objects for calculation.

The calculation process creates conditions from the Rate Based Funding calculation results and write them to the account product measures storage. Some KPIs can also be written back to the Rate Based Funding Objects in Salesforce.

## Resource


```nolang
SCHEDULE_RATE_BASED_FUNDING_CALCULATION
```

## Available version

55.0

## Apex Request Example


```apex
String salesOrg = '0001'; // Sales Organization name
<namespace>.Job jobInstance = new <namespace>.Job();
Set<Id> rbfIds = new Set<Id>{'rbfId_1','rbfId_2'};//Ids from RBF records
jobInstance.JobChainName = 'TPM_Calculation_Chain_'+Datetime.now().getTime();
jobInstance.JobName = 'ScheduleRateBaseFundingJob';
jobInstance.JobModes = new List<String>{'MapCalculationResultsWithKpiMap','WritebackConditionRecords'};
jobInstance.JobThreads = 25; // ⚡ ADD: Number of parallel workers (default: 5, max: 25 on production/full copy sandbox, 3 on other sandboxes)
List<cgcloud__Rate_Based_Funding__c> rbfs = new List<cgcloud__Rate_Based_Funding__c>([SELECT Id FROM cgcloud__Rate_Based_Funding__c WHERE Id IN :rbfIds]);
<namespace>.ScheduleRBFCalculationCallout callout = new <namespace>.ScheduleRBFCalculationCallout(salesOrg);
<namespace>.OffPlatformCalloutResponse response = callout.execute(
    <namespace>.TransactionHandler.getTransactionIdentifier(), 
    jobInstance, 
    rbfs
);
if (response.status != 200) {
    //Handle error
}
```

