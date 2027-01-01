---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4021e278abb162580898303583cb3c355ca5a8b06ddb057b9db057fe5997871f
title: Add Surcharges to an Insurance Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_add_surcharges_to_insurance_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_add_surcharges_to_insurance_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a79383e3b744cbf7fba3e0697a4647e33de73780a308fdb0a535c3c255f76f7
description: Add surcharges to define taxes and fees for billing, proration, and refunds.
products:
  - Insurance
release: "264"
---
# Add Surcharges to an Insurance Policy

Add surcharges to define taxes and fees for billing, proration, and refunds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d360423e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d360423e72 ">To create an insurance policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d360423e72 ">FSC Insurance, Insurance Brokerage Foundation Insurance Brokerage Policy Management,
              and Insurance Brokerage Policy Management User Advanced</td>

          </tr>
        </tbody>
      </table>

1. Open the insurance policy, asset, participant, or coverage.
2. From the Insurance Policy Surcharges related list, click **New**.
3. Enter the surcharge details.
    1. Enter a surcharge name and select an insurance policy.
    2. Enter the surcharge amount, select the type (Tax or Fee), and specify whether proration is allowed for billing.
4. Optionally, enable **Refund Allowed** to generate refunds when a policy is canceled before the end of the term.
5. Save the surcharge.

- **[Considerations for Using Surcharges](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_considerations_for_using_surcharges.htm&release=264.0.0&type=5)**  
    Learn how to set up and manage surcharges correctly to avoid billing issues and ensure accurate calculations.
- **[Understand Proration and Refunds](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_understand_proration_and_refunds.htm&release=264.0.0&type=5)**  
    Proration and refund settings control how surcharge amounts are adjusted and reversed across policy lifecycle events.