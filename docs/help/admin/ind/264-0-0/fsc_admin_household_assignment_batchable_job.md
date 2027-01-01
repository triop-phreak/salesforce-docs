---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 516fb78ef2fca6036761e6c10b3a743eb78080b3ba8383b43141869398efb7c8
title: The HouseholdAssignmentBatchable Job (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_household_assignment_batchable_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_household_assignment_batchable_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73129d3f4b0916494e04c00396af2495dedc4baadd2171e876fad79e7cf01ea2
description: If you enabled the Record Rollup Optimization setting, use the HouseholdAssignmentBatchable batch job instead of the GroupAssignmentBatchable job to roll up records in batches.
products:
  - Financial Services
release: "264"
---
# The HouseholdAssignmentBatchable Job (Managed Package)

If you enabled the Record Rollup Optimization setting, use the HouseholdAssignmentBatchable batch job instead of the GroupAssignmentBatchable job to roll up records in batches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

## For a Single Object, With Rollup Settings

To run the job for a single object with rollup settings defined in the Record Rollup Configuration custom setting, use this code.

```
FinServ.HouseholdAssignmentBatchable.runJob('Task');
```

## For Multiple Objects, With Rollup Settings

To run the job for multiple objects sequentially with rollup settings defined in the Record Rollup Configuration custom setting, use this code.

```
FinServ.HouseholdAssignmentBatchable.runJob(new List<String> {'FinancialAccount__c', 'Task'});
```

## For One or More Objects, Overriding the Rollup Settings

To run the job for one or more objects, overriding the custom rollup settings, you must construct new instances of the FinServ.HouseholdAssignmentBatchable.RecordRollupConfig class and pass them to FinServ.HouseholdAssignmentBatchable.runJob(List<FinServ.HouseholdAssignmentBatchable.RecordRollupConfig> recordRollupConfigs).

FinServ.HouseholdAssignmentBatchable.RecordRollupConfig provides two constructors.

```
//startTime, endTime can be set to null.
//When set to null, the filter is not applied when querying the object.

//Constructor 1:
RecordRollupConfig(String objectName, Datetime startTime, Datetime endTime)

//Constructor 2:
RecordRollupConfig(String objectName, Datetime startTime, Datetime endTime, Integer scope)
```

Sample code:

```
FinServ.HouseholdAssignmentBatchable.RecordRollupConfig recordRollupConfigFinancialAccount = new FinServ.HouseholdAssignmentBatchable.RecordRollupConfig('FinancialAccount__c', DateTime.newInstance(2009, 3, 4, 21, 2, 2), null, 500);
FinServ.HouseholdAssignmentBatchable.RecordRollupConfig recordRollupConfigCase = new FinServ.HouseholdAssignmentBatchable.RecordRollupConfig('Case', null, null);

List<FinServ.HouseholdAssignmentBatchable.RecordRollupConfig> recordRollupConfigs = new List<FinServ.HouseholdAssignmentBatchable.RecordRollupConfig>{recordRollupConfigFinancialAccount, recordRollupConfigCase};

FinServ.HouseholdAssignmentBatchable.runJob(recordRollupConfigs);
```

To run the jobs concurrently for multiple objects, you can call FinServ.HouseholdAssignmentBatchable.runJob() multiple times. Here’s an example.

```
FinServ.HouseholdAssignmentBatchable.runJob('Task');
FinServ.HouseholdAssignmentBatchable.runJob('Claim');
```