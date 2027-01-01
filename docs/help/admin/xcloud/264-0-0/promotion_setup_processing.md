---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e04a00d659ae670877ddd81fcd16ba15fcbd94c1211cffdbd99655dd0e20150
title: Transaction Journal Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63f95aa1f9a5ae9ea34cbf6135ffd31af681a0106bebe4bb02db11ea5f433054
description: Promotion Setup can process incoming and new Acrrual and Redemption-type transaction journals either in real time or in batches. You can also use both methods simultaneously for a loyalty program process.
products:
  - Loyalty Management
release: "264"
---
# Transaction Journal Processing

Promotion Setup can process incoming and new Acrrual and Redemption-type transaction journals either in real time or in batches. You can also use both methods simultaneously for a loyalty program process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

- **[Rules to Process Transaction Journals](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_rules.htm&release=264.0.0&type=5)**  
    Loyalty program process rules process transaction journals when they fulfill a set of predefined criteria.
- **[Process Transaction Journals in Real Time](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_real_time.htm&release=264.0.0&type=5)**  
    The Transaction Journal Execution Business API lets you process transactions in real time as soon as members make a transaction. You can integrate the Connect API with apps that generate transactions for a sale or service.
- **[Process Transaction Journals in Batches](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_batch_concept.htm&release=264.0.0&type=5)**  
    You can either use a Flow action or use Batch Management jobs to process pending Transaction Journal records in batches.
- **[Simulate Transaction Journal Processing by Loyalty Program Processes](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_simulation.htm&release=264.0.0&type=5)**  
    Design loyalty program processes and then simulate how the loyalty program process processes pending or processed transaction journals.