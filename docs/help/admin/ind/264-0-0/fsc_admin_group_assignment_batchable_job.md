---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fae8b4272e49be9f64eabb940e99c02f0a3632a64812e2972264b7e63fcb2498
title: The GroupAssignmentBatchable Job (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_group_assignment_batchable_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_group_assignment_batchable_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58754f4ed9058c49d4a775df9e60c4118355fff30f9a62033f901ff2e056ddb6
description: Run the GroupAssignmentBatchable job to perform group record rollups in batches. If you defined rollup settings for objects (using the Record Rollup Configuration custom setting), you can use the RecordRollupConfig method to run the GroupAssignmentBatchable job. The RecordRollupConfig method lets you perform group record rollups for one or more objects at a time.
products:
  - Financial Services
release: "264"
---
# The GroupAssignmentBatchable Job (Managed Package)

Run the GroupAssignmentBatchable job to perform group record rollups in batches. If you defined rollup settings for objects (using the Record Rollup Configuration custom setting), you can use the RecordRollupConfig method to run the GroupAssignmentBatchable job. The RecordRollupConfig method lets you perform group record rollups for one or more objects at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

## For All Objects, With Rollup Settings

To run the job for all objects with rollup settings defined in the Record Rollup Configuration custom setting, use this code.

```
Database.executeBatch(new FinServ.GroupAssignmentBatchable());
```

## For One or More Objects, Overriding the Rollup Settings

To run the job for one or more objects, overriding the custom rollup settings, you must construct new instances of the FinServ.GroupAssignmentBatchable.RecordRollupConfig class and pass them to FinServ.GroupAssignmentBatchable.runRecordRollupJob(List<FinServ.GroupAssignmentBatchable.RecordRollupConfig> recordRollupConfigs).

FinServ.GroupAssignmentBatchable.RecordRollupConfig provides two constructors.

```
//startTime, endTime, and scope can be set to null.
//When set to null value, the values are read from the custom setting.

//Constructor 1:
RecordRollupConfig(String objectName, Datetime startTime, Datetime endTime)

//Constructor 2:
RecordRollupConfig(String objectName, Datetime startTime, Datetime endTime, Integer scope)
```

Sample code:

```
FinServ.GroupAssignmentBatchable.RecordRollupConfig recordRollupConfigFinancialAccount = new FinServ.GroupAssignmentBatchable.RecordRollupConfig('FinancialAccount__c', DateTime.newInstance(2009, 3, 4, 21, 2, 2), null, 500);
FinServ.GroupAssignmentBatchable.RecordRollupConfig recordRollupConfigCase = new FinServ.GroupAssignmentBatchable.RecordRollupConfig('Case', null, null, null);

List<FinServ.GroupAssignmentBatchable.RecordRollupConfig> recordRollupConfigs = new List<FinServ.GroupAssignmentBatchable.RecordRollupConfig>{recordRollupConfigFinancialAccount, recordRollupConfigCase};

FinServ.GroupAssignmentBatchable.runRecordRollupJob(recordRollupConfigs);
```