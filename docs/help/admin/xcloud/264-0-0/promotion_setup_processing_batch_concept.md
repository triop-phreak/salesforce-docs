---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25c955de18024b24237de14389726cf255945f2534db514f1600262c127ea66d
title: Process Transaction Journals in Batches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_processing_batch_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eea180193b83a9446e61e35decd5b4951dc83c330ea0f2989b19a179d17e40c7
description: You can either use a Flow action or use Batch Management jobs to process pending Transaction Journal records in batches.
products:
  - Loyalty Management
release: "264"
---
# Process Transaction Journals in Batches

You can either use a Flow action or use Batch Management jobs to process pending Transaction Journal records in batches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

- **[Process Transaction Journals in Batches by Using Flow Action](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch.htm&release=264.0.0&type=5)**  
    Use the Run Program Process for Transaction Journal action in Flows to process transaction journals in batches. This action only processes the transaction journals whose status is Pending.
- **[Process Transaction Journals in Batches Using Batch Management](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch_job.htm&release=264.0.0&type=5)**  
    Schedule Loyalty Program Process type Batch Management jobs to process pending Transaction Journal records in manageable batches. Loyalty Program Process type jobs select and process transaction journals based on the filter criteria that you define for the job.