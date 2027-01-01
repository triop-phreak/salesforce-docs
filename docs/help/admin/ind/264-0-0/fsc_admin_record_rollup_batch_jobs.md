---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfc1ac4f681736d35ab260388c7be9d379912ec9951eb3d6a16907b3093faac7
title: Record Rollup Batch Jobs (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_record_rollup_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_record_rollup_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8cfc9e3a715c7991309fdf5dc7bb165f4961fb4b47bd8ea4aeb81be3b96123d
description: Record rollups populate the household on the records that are associated with members of a household. You can perform record rollups in real time (through triggers) or in batches using batch jobs.
products:
  - Financial Services
release: "264"
---
# Record Rollup Batch Jobs (Managed Package)

Record rollups populate the household on the records that are associated with members of a household. You can perform record rollups in real time (through triggers) or in batches using batch jobs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

To enable record rollup processing through triggers, enable the Enable Group Record Rollups setting. To perform record rollups in batches, use the GroupAssignmentBatchable batch job.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important If you have enabled the Record Rollup Optimization setting, use the HouseholdAssignmentBatchable batch job instead of the GroupAssignmentBatchable job to roll up records in batches.

Only one of the two batch jobs, GroupAssignmentBatchable or HouseholdAssignmentBatchable, can be used in an org. GroupAssignmentBatchable is enabled by default in orgs. To use the HouseholdAssignmentBatchable job, enable the Record Rollup Optimization setting.

- **[The GroupAssignmentBatchable Job (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_group_assignment_batchable_job.htm&release=264.0.0&type=5)**  
    Run the GroupAssignmentBatchable job to perform group record rollups in batches. If you defined rollup settings for objects (using the Record Rollup Configuration custom setting), you can use the RecordRollupConfig method to run the GroupAssignmentBatchable job. The RecordRollupConfig method lets you perform group record rollups for one or more objects at a time.
- **[The HouseholdAssignmentBatchable Job (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_household_assignment_batchable_job.htm&release=264.0.0&type=5)**  
    If you enabled the Record Rollup Optimization setting, use the HouseholdAssignmentBatchable batch job instead of the GroupAssignmentBatchable job to roll up records in batches.

#### See Also

- [Enable Group Record Rollups (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_group_record_rollup.htm&release=264.0.0&type=5 "When you enable record rollups at the group level, all corresponding records are stamped with the Primary Group in the Household__c lookup field. As a result, the rolled up records are displayed at the group level on the corresponding components or related lists.")
- [Define Rollup Settings for Objects (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_group_record_rollup.htm&release=264.0.0&type=5 "For faster record rollups at the household level when performing rollups in batches, use the Record Rollup Configuration custom setting to configure various rollup settings for each object individually. For example, you can define a batch size to limit the number of records in each batch. When you run the batch job to roll up records, these settings help improve the performance of the batch job.")