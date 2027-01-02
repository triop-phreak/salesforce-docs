---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f23d58c54b25cec4bb2a792ec9c5db5e0021623a6108b8e6d20e4734f46d761
title: Schedule Fund Calculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-schedule-fund-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-fund-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc8bf352109d8f2ca8714dba0eb2b9e5e3c8b214d590e5d96b3d2e5242467f03
products:
  - Consumer Goods
---

# Schedule Fund Calculation

Enqueues a given list of funds for batch calculation. The calculation result is transferred back to Salesforce via the KPI Upload once the calculation is finished.

## Resource


```nolang
SCHEDULE_FUND_CALCULATION
```

## Available version

55.0

## Apex Request Example


```apex
// name of the salesorg for which the job should be scheduled
String salesOrg = '0001';
<namespace>.ScheduleFundCalculationCallout callout = new <namespace>.ScheduleFundCalculationCallout(salesOrg);
// Log Transaction Id
String txId = <namespace>.TransactionHandler.getTransactionIdentifier();
// Job object
<namespace>.Job job = new <namespace>.Job();
job.JobChainName = 'TPM_Calculation_Chain_<timestamp>';
job.JobName = 'FundCalculation';
job.BatchChainType = 'default';
job.JobThreads = 25; // ⚡ ADD: Number of parallel workers (default: 5, max: 25 on production/full copy sandbox, 3 on other sandboxes)
// Account Plans in Scope
List<cgcloud__Fund__c> fundsToCalculate = [
    SELECT Id FROM cgcloud__Fund__c 
    // WHERE cgcloud__Sales_Org__c = :salesOrg 
    // AND ... 
];
<namespace>.OffplatformCalloutResponse response = callout.execute(txId, job, fundsToCalculate);
if (response.status != 200) {
   // Handle error
}

```

