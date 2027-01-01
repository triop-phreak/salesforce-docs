---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb81c46d8b3c352eec3610f1e50cb1561e27df1ac160d61172aaa15c46b43e84
title: Adjust Policy Component Prices in an Endorsement for Milestone Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_adjust_policy_component_prices_in_an_endorsement_for_milestone_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_adjust_policy_component_prices_in_an_endorsement_for_milestone_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 898a7739160c820f47fbad0f6808005b34041684417e2bb67c0130ebd333a23c
description: Modify the price of policy components, such as coverages or surcharges, as part of an endorsement to automatically calculate the difference in cost.
products:
  - Insurance
release: "264"
---
# Adjust Policy Component Prices in an Endorsement for Milestone Billing

Modify the price of policy components, such as coverages or surcharges, as part of an endorsement to automatically calculate the difference in cost.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

1. Open the Insurance Policy record and click **Edit**.
2. Navigate to the Related tab and select the component you want to modify (for example, a Coverage or Surcharge record).
3. From the actions menu, click **Issue Endorsed Policy**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note The system compares this version to the previous one to calculate the delta (difference) for premiums, fees, and commissions.
4. Open the Transactions tab of the original policy.
5. From the actions menu of the endorsed policy, click **Send to Billing**.

After you issue an endorsed policy, the system:

- Creates an Insurance Policy Transaction to capture the overall price change.
- Generates Transaction Details to break down the change across policy components.
- Calculates the difference (delta) between the updated policy and the previous version
- Applies the selected billing treatment:
    - If milestone billing is configured, the amount is distributed across milestones.
    - If not, the amount is billed as a one-time adjustment.