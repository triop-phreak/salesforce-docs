---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3815f4af5c036a391a8023e135adcacf9f96f34e2d89bf4ae890c02b9aed03c2
title: Add Opportunity Stage Picklist Values for Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_oppty_stage_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_oppty_stage_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d781f9036cceb9ccd86dc15cb4b90e68a7f0425b8dddf2a9cc9d4566e0553742
description: To help users track their open client opportunities, add picklist values to the Stage field.
products:
  - Financial Services
release: "264"
---
# Add Opportunity Stage Picklist Values for Financial Services

To help users track their open client opportunities, add picklist values to the Stage field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**, open **Opportunity**, then select **Fields & Relationships**.
2. Select **Stage**.
3. Create opportunity stage picklist values that suit your business process. We suggest Assessment Needed, Develop Proposal, Client Presentation, and Initiate Transfer.
    1. From Opportunity Stages Picklist Values, click **New**.
    2. Name the stage.
    3. Enter the probability that the stage represents.
        
        We suggest these percentages: Assessment Needed—25, Develop Proposal—50, Client Presentation—75, and Initiate Transfer—90.
    4. Save your changes.
4. Configure the sales processes.
    1. From Setup, enter Sales Processes in the Quick Find box, and then select **Sales Processes**.
    2. Click **Opportunity Process**.
    3. Remove any existing values from Selected Values and add the stages created above.
    4. Save your changes.
    5. Repeat these steps for Wallet Share.