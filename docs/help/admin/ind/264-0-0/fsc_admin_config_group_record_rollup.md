---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46be908665215b2674a8410c3f8da0784b078f61619212606d4b94fc99d10a48
title: Define Rollup Settings for Objects (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_group_record_rollup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_group_record_rollup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82ba3c7019fb6f1683d7b02ed6bc0b9e4b6166d15a014dbb761adb69dc44c0c3
description: For faster record rollups at the household level when performing rollups in batches, use the Record Rollup Configuration custom setting to configure various rollup settings for each object individually. For example, you can define a batch size to limit the number of records in each batch. When you run the batch job to roll up records, these settings help improve the performance of the batch job.
products:
  - Financial Services
release: "264"
---
# Define Rollup Settings for Objects (Managed Package)

For faster record rollups at the household level when performing rollups in batches, use the Record Rollup Configuration custom setting to configure various rollup settings for each object individually. For example, you can define a batch size to limit the number of records in each batch. When you run the batch job to roll up records, these settings help improve the performance of the batch job.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to Record Rollup Configuration.
3. Click **New** to add an object and define rollup settings for the object.
4. If you have triggers that don't depend on the Household field, the **Skip Triggers** can improve rollup performance.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Rollup by Lookup, depends on the Household field. If you use Rollup by Lookup, don’t select Skip Triggers.
5. To update records without updating the Last Modified By and Last Modified Date fields, select **Update Records Silently**.
    
    ![Record Rollup Configuration Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_admin_record_rollup.PNG)
6. Save your changes.

Repeat the steps to add the objects that you want to define these settings.

#### See Also

- [Optimize Record Rollup Performance (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_optimize_rollups.htm&release=264.0.0&type=5 "Use Optimize Record Rollups to optimize record rollup performance.")
- [Record Rollup Batch Jobs (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_record_rollup_batch_jobs.htm&release=264.0.0&type=5 "Record rollups populate the household on the records that are associated with members of a household. You can perform record rollups in real time (through triggers) or in batches using batch jobs.")