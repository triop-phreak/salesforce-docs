---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2755580c1565c4a29f49181e5e945cdcd72a9b09fea11c7da8ab94099730343c
title: Pricing Adjustment Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_pricing_adjustment_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_adjustment_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 564464123c7ac8eecc90387389ec476078692fb73fbfb4cee00a82758cb4585c
description: Utilizing pricing adjustment batch jobs is key for efficient, accurate bulk pricing updates. You can initiate these operations directly from the Related List and List View components of Price Book Entry, Attribute Based Adjustment, Bundle Based Adjustment, and Price Adjustment Tier objects.
products:
  - Revenue Cloud
release: "264"
---
# Pricing Adjustment Batch Jobs

Utilizing pricing adjustment batch jobs is key for efficient, accurate bulk pricing updates. You can initiate these operations directly from the Related List and List View components of Price Book Entry, Attribute Based Adjustment, Bundle Based Adjustment, and Price Adjustment Tier objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

For failed requests, a detailed report with error messages is available via the related list of the batch job record. This allows you to quickly identify issues, make necessary edits, and re-execute the job to ensure all adjustments are applied successfully.

Let’s explore the primary tasks you can perform using the Pricing Adjustment Batch Jobs feature.

- **[Perform a Pricing Adjustment Batch Job](https://help.salesforce.com/s/articleView?id=ind.pricing_perform_pricing_adjustment_batch_job.htm&release=264.0.0&type=5)**  
    Before you begin a pricing adjustment batch job, remember the following.
- **[View Pricing Adjustment Batch Job Logs](https://help.salesforce.com/s/articleView?id=ind.pricing_view_pricing_adjustment_batch_job_logs.htm&release=264.0.0&type=5)**  
    After your pricing adjustment batch job record is created, you can check the status and details of the job. If your batch job has failed or partially failed, you can review the generated logs to find out the reason for the failure.
- **[Fix and Execute Failed Pricing Adjustment Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.pricing_execute_failed_pricing_batch_jobs.htm&release=264.0.0&type=5)**  
    You can resolve issues with your failed records by making the necessary edits and running the pricing batch job again. For example, a pricing adjustment batch job may fail when an adjustment relies on a product attribute that is missing or invalid.