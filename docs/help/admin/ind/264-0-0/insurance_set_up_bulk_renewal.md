---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4948ce44043b6761710f299d88c2b1d2bf5aab7f995b335fc3988800437b0dc5
title: Set Up Bulk Renewal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_bulk_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ced40ab1f696bde1860b2e3b96f979c87a11624fe63aa13fc7203fd2f34e98e
description: Configure the flow and batch job definitions for the bulk renewal process.
products:
  - Insurance
release: "264"
---
# Set Up Bulk Renewal

Configure the flow and batch job definitions for the bulk renewal process.

- **[Set Up Bulk Renewal by Using Industries Batch Job](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_batch_job.htm&release=264.0.0&type=5)**  
    Set up a batch job that uses specific query criteria to identify eligible policies for renewal and to trigger the renewal process through a custom flow. The batch job definition must include a flow that runs for each policy record returned by the query. Call the renewInsurancePolicies invocable action within this flow to queue each policy for renewal. The renewInsurancePolicies invocable action is available out of the box, but you must manually create and configure the flow to use it. Schedule the batch job by using a schedule-triggered flow to run the renewal process at a specified time.
- **[Set Up Bulk Renewal by Using a Custom Action](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_custom_action.htm&release=264.0.0&type=5)**  
    Use a custom Apex action to renew specific policies outside the bulk job flow.