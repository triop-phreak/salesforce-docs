---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82c83928f81b31e3987d0a0a8d030d33218b42fe242c521de72d4caeaf5ac2e9
title: Adjust Policy Component Prices in an Endorsement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_adjust_policy_component_prices_in_endorsement_upfront.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_adjust_policy_component_prices_in_endorsement_upfront.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66f04bf07e3b65d78bfa814d21aca58bfb6ad868fc9333bc9c07f926d13487f1
description: Modify the price of policy components, such as coverages or surcharges, as part of an endorsement to automatically calculate the difference in cost.
products:
  - Insurance
release: "264"
---
# Adjust Policy Component Prices in an Endorsement

Modify the price of policy components, such as coverages or surcharges, as part of an endorsement to automatically calculate the difference in cost.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

1. From the actions menu of the policy, click **Endorse**.
2. Navigate to the **Related** tab and select the component you want to modify (for example, a Coverage or Surcharge record).
3. Click **Edit**, update the amount, and **Save** your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Price changes must be chronological. However, the system supports out-of-sequence cancellations.
4. From the actions menu, click **Issue Endorsed Policy**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note The system compares this version to the previous one to calculate the delta (difference) for premiums, fees, and commissions.
5. From the actions menu of the policy record, click **Send to Billing**.

After you issue the endorsed policy, the system:

- Creates an Insurance Policy Transaction to capture the overall price change.
- Generates Transaction Details to break down the change across policy components.
- Calculates the difference (delta) between the updated policy and the previous version.

The system applies the billing treatment from the issued policy version to the delta price change to ensure the new amounts are billed correctly.