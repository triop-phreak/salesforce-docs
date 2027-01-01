---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 841e19730bd38759415a5bf45bac21fe7c060ce9a829d802df306259aff4d6bb
title: Add Assets or Participants to a Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_add_assets_or_participants_to_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_add_assets_or_participants_to_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4989583a1876a5a69409b907594649b82d123b4b6eca524933eda8b46eb851d3
description: Add insured assets or insured participants to define what or who is covered by the policy.
products:
  - Insurance
release: "264"
---
# Add Assets or Participants to a Policy

Add insured assets or insured participants to define what or who is covered by the policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d198724e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d198724e72 ">To create an insurance policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d198724e72 ">FSC Insurance, Insurance Brokerage Foundation Insurance Brokerage Policy Management,
              and Insurance Brokerage Policy Management User Advanced</td>

          </tr>
        </tbody>
      </table>

1. From the Insurance Policy, on Insurance Policy Assets or Insurance Policy Participants related list, click **New**.
2. Enter the required details.
    
    The Standard Premium is required and is used to calculate the Term Premium automatically based on the policy effective dates. You can optionally enter Standard Tax and Standard Fee values. However, for billing and proration, taxes and fees should be defined using Insurance Policy Surcharges. All taxes and fees used for billing must come from the surcharge entity.
3. Save your changes.