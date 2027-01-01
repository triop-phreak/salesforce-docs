---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca098542fc5d7e5d22a6f9d33c5b1443eed474e92c2fa5ea0467082104f51d63
title: Batch Management with Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_custom_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_custom_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef5a236e6769d6e38ad63cb5bda6d1f64cc151e5b1e14f8bf23a78b4efcf11e0
description: Rebate Management flows use Batch Management capabilities to process a large number of filtered and aggregated transactions in manageable batches, and calculate rebate amounts. Two predefined batch jobs, Calculate Rebate Payout and Calculate Rebate Payout for All Periods, that are available with Rebate Management and can be used in any scheduled flow. Modify the predefined batch jobs, or create your own.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Batch Management with Rebate Management

Rebate Management flows use Batch Management capabilities to process a large number of filtered and aggregated transactions in manageable batches, and calculate rebate amounts. Two predefined batch jobs, Calculate Rebate Payout and Calculate Rebate Payout for All Periods, that are available with Rebate Management and can be used in any scheduled flow. Modify the predefined batch jobs, or create your own.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Use the Predefined Batch Jobs for Rebate Management

In Setup, find the predefined batch jobs under Workflow Services.

The Calculate Rebate Payout batch job processes Rebate Member Product Aggregate records in batches of 200 and updates the payout values in Member Payout records. This batch job is used in the Rebate Orchestration Flow.

![The predefined Batch Management job with Rebates as group, and Rebate Member Product Aggregate as object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/predefined_batch_management_job_with_rebate_management.png)

The Calculate Rebate Payout for All Periods predefined batch management job processes Rebate Member Product Aggregate records in batches of 2,000 and updates the payout values in Member Payout records. This batch job is used in the Rebate Orchestration Flow 2.

![The predefined Batch Management job with Rebates as group, and Rebate Member Product Aggregate as object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/batch_job_calc_all_periods.png)

If your org uses a different object to store aggregate records, change the Source Object in the batch job definition. You can also define filter criteria based on which records you select for processing. And you can schedule your batch jobs using scheduled flows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note The default batch size for rebate payout processing is 2,000 records. You can adjust this value between 200 and 2,000 based on data volume and any custom logic. If Apex governor limits are exceeded, consider reducing the batch size. Make changes only after evaluating system performance and processing requirements.

## Create Custom Batch Job for Rebate Management

If you want to define your own filter criteria, or change any parameters, create your own custom batch job. When creating a batch job, make sure you select the following:

- Select Execution Process as an active Flow definition API name
- Select Group as Rebates.
- Select the Source Object as the aggregate object.
- For the Calculate Rebate Payout batch job, define criteria to filter records by payout period, and last calculation date. You can add additional criteria.
- For the Calculate Rebate Payout for All Periods batch job, define criteria to filter records by last calculation date. You can add additional criteria.

For detailed instructions, see [Create a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_create_batch_job.htm&language=en_US).

After a batch job is run, track the progress and status of the batch job and its job parts using Monitor Workflow Services. For detailed instructions, see [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&language=en_US).

#### See Also

- [Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management.htm&type=5&language=en_US)
- [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm)
- [Things to Keep in Mind While Using Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_limits.htm&language=en_US)
- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Monitor Your Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&type=5&language=en_US)