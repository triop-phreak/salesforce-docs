---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 504d5545c62f0f4d64e762280231552279c77eba4535c59ef5be0c219bab0f2a
title: Run Loyalty Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_run_loyalty.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_run_loyalty.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aca18a824fbc6259a9857d130c00cc5e226e3d09919bc9b37ff88fdf44b375b0
description: After loyalty program managers activate promotions that use loyalty program templates, set up a process or integrate an API to apply promotions for member transactions. Admins and system integrators can set a process or an integration to apply promotions for member transactions in real-time or in batches.
products:
  - Loyalty Management
release: "264"
---
# Run Loyalty Promotions

After loyalty program managers activate promotions that use loyalty program templates, set up a process or integrate an API to apply promotions for member transactions. Admins and system integrators can set a process or an integration to apply promotions for member transactions in real-time or in batches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Activate the Promotion’s Loyalty Program Process

You must activate the loyalty program process that contains a promotion’s rule. Only an active loyalty program process can process transaction journals. After you activate the process, admins can configure how to run the loyalty program process for transaction journals.

## Use Flow Action to Apply Promotions for Transactions in Batches

Create a flow with the Run Program Process for Transaction Journal action to run the loyalty program process applicable for transaction journals. To learn more about how to use the Run Program Process for Transaction Journal action, see [Process Transaction Journals in Batches by Using Flow Action](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch.htm&type=5&language=en_US).

## Use Batch Management Jobs to Apply Promotions for Transactions in Batches

Create a batch job to run the loyalty program process applicable for transaction journals. To learn more about how to set up loyalty program process batch jobs, see [Process Transaction Journals in Batches Using Batch Management](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch_job.htm&type=5&language=en_US).

## Use Business API to Apply Promotions for Transactions in Real-Time

Integrate the Transaction Journal Execution Business API with external systems such as a POS system or your shopping site. The API creates transaction journals and runs the applicable loyalty program process for the transaction journals. To learn more about the Transaction Journal Execution API, see [Transaction Journal Execution](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_loyalty_program_realtime.htm).

## How Does the Promotion’s Rule Process Transaction Journals

A loyalty program process is applicable for a transaction journal when the journal type and subtype of the transaction journal and loyalty program process match. The rules of the applicable loyalty program process apply to the transaction journal. When the loyalty program process applies to a transaction journal, the rule that’s associated with the promotion also processes the transaction journal. A promotion rule checks if the transaction journal is eligible for the promotion and rewards the member if the transaction journal is eligible.

- **[Transaction Journal Execution API](https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_run_pricing_transaction_journal_api.htm&release=264.0.0&type=5)**  
    Process non-pricing rewards for customers after they select promotions and place their orders.