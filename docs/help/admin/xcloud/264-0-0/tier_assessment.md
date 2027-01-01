---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56ab1d947d5217dfd14e7bf46835169035d78d1dd65339530dc324e22dce88ae
title: Tier Assessment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/tier_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.tier_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 210d1265cd0e9f91e3e8b33f3c2ac94c07c09f4c1006f287420cb46d145fbd18
description: Review the tier assignment of members at regular intervals and at the end of the tier period to check whether members are eligible for a tier upgrade based on their current qualifying points balance. You can either use a loyalty program process or a flow to upgrade the tier of the eligible members.
products:
  - Loyalty Management
release: "264"
---
# Tier Assessment

Review the tier assignment of members at regular intervals and at the end of the tier period to check whether members are eligible for a tier upgrade based on their current qualifying points balance. You can either use a loyalty program process or a flow to upgrade the tier of the eligible members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

- **[Configure a Tier Assessment Process](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_simplified_tier_assessment.htm&release=264.0.0&type=5)**  
    Loyalty program managers can define the minimum point balance that members require to be eligible for each tier in a tier group. A loyalty program process is automatically created based on the eligible point balance that the loyalty program manager has specified for each tier. The loyalty program process assesses and changes member tier based on the current qualifying point balance of members. If a member’s tier expiration date has passed, the process reassigns the member to the applicable tier based on their current point balance.
- **[Assess Member Tier by Using Loyalty Program Process](https://help.salesforce.com/s/articleView?id=xcloud.tier_assessment_loyalty_program_process.htm&release=264.0.0&type=5)**  
    Configure a Tier Processing type loyalty program process to change the tier of your members. To help assess and change member tiers based on your required schedule, use a Batch Management job to run the tier change process.
- **[Assess Member Tier by Using Flows](https://help.salesforce.com/s/articleView?id=xcloud.tier_assessment_flow.htm&release=264.0.0&type=5)**  
    Configure a flow to assess and upgrade the tier of members. Use Data Processing Engine to find the members who are eligible for a tier upgrade and a decision table to choose the tier that an eligible member can be upgraded to.