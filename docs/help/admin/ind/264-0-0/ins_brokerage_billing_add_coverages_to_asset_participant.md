---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c7926bebe5e80150620154a382ee12ec5bd980f9b2aa0df751b69f6795f036e
title: Add Coverages to an Asset or Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_add_coverages_to_asset_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_add_coverages_to_asset_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 442c4e0654b7931e758d4631666eac1aa127e84f6e8ff69134ed7451b5e9a1c3
description: Add coverages under an asset or participant to define the insured risks.
products:
  - Insurance
release: "264"
---
# Add Coverages to an Asset or Participant

Add coverages under an asset or participant to define the insured risks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114952e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114952e72 ">To create an insurance policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114952e72 ">FSC Insurance, Insurance Brokerage Foundation Insurance Brokerage Policy Management,
              and Insurance Brokerage Policy Management User Advanced</td>

          </tr>
        </tbody>
      </table>

1. Open the insurance policy asset or participant and go to Insurance Policy Coverages related list, and click **New**.
2. Enter the coverage details. Coverage Name, Insurance Policy, and Standard Premium are mandatory.
3. Save the coverage.
    
    Coverages inherit the policy effective dates for premium calculation.