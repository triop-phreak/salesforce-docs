---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a61fe5e2a4eb511e9cbce35e053c7c2ccc43041fdf3b369a5aa52175be363947
title: Create Queues for Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_create_queues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_create_queues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35a72112e47a70cddc344aea664cf229dc2d8a2aa09f6291348c3b010db64c69
description: "Create Salesforce queues to contain fatally failed steps: For example, you can create a queue for each group in your organization that handles fallout. These queues must include Fulfillment Step as a supported object."
products:
  - Revenue Cloud
release: "264"
---
# Create Queues for Dynamic Revenue Orchestrator

Create Salesforce queues to contain fatally failed steps: For example, you can create a queue for each group in your organization that handles fallout. These queues must include Fulfillment Step as a supported object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

1. From Setup, enter Queues in the Quick Find box, then select **Queues**.
2. Select **New Queue**.
3. Select **Fulfillment Step** as the supported object.
4. Assign users to the queue. These users must have Fulfillment Manager/Operator permission set assigned or have the Fulfillment User profile.