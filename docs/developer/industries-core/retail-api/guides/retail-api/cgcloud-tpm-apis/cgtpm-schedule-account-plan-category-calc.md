---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13863e6f022ade8e34890d9cab76c4de5be60cc1c0393e9be1871ddbf0e274be
title: Schedule Account Plan Category Calculation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-tpm-apis/cgtpm-schedule-account-plan-category-calc.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cgtpm-schedule-account-plan-category-calc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efec0aaef60752c893b6cc4781ec5b1f399ae82a82e12c21eb83cc2647693fff
products:
  - Consumer Goods
---

# Schedule Account Plan Category Calculation

Schedules one or multiple account plan categories for batch calculation. It accepts up to 1000 account plan categories and schedules them for calculation.

**note:** This endpoint can be used to schedule account plan calculations per category in case customer business plans and the account plan calculation V2 is used.

## Resource


```nolang
SCHEDULE_ACCOUNT_PLAN_CATEGORY_CALC
```

## Available version

55.0

## Apex Request Example


```apex
// name of the salesorg for which the job should be scheduled
String salesOrg = '0001';
<namespace>.ScheduleAccountPlanCategoryCalcCallout callout = new <namespace>.ScheduleAccountPlanCategoryCalcCallout (salesOrg);
// Log Transaction Id
String txId = <namespace>.TransactionHandler.getTransactionIdentifier();
// Job object
<namespace>.Job job = new <namespace>.Job();
job.JobChainName = 'TPM_Calculation_Chain_<timestamp>';
job.JobName = 'AccountPlanCategoryCalculation';
job.BatchChainType = 'default';
job.JobThreads = 25; // ⚡ ADD: Number of parallel workers (default: 5, max: 25 on production/full copy sandbox, 3 on other sandboxes)
// Account Plans in Scope
List<cgcloud__Account_Plan_Category__c> accountPlanCategoriesToCalculate = [
    SELECT Id FROM cgcloud__Account_Plan__c 
    // WHERE cgcloud__Account_Plan__r.cgcloud__Sales_Org__c = :salesOrg 
    // AND ... 
];
<namespace>.OffplatformCalloutResponse response = callout.execute(txId, job, accountPlanCategoriesToCalculate, options);
if (response.status != 200) {
   // Handle error
}
```

