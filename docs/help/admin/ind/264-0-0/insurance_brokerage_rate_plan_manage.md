---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff7940baa4172eaa815d05bd0c5de8c12691289218192f1f13a817ee6bc51918
title: Manage Rate Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_rate_plan_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8983cdb9e215115c7a0035a3aff7f21775d384b0b1221cb64c1a81b388305140
description: Create a rate plan on the policy record and edit rate plan line items as needed.
products:
  - Insurance
release: "264"
---
# Manage Rate Plans

Create a rate plan on the policy record and edit rate plan line items as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118742e75">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118742e75 ">To use rate plan:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118742e75 ">Insurance Policy Management User</td>

            </tr>
          </tbody>
        </table>

## Create Rate Plan

To use a rate plan for an Insurance Policy, create the plan on the policy record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118742e163">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118742e163 ">To use rate plan:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118742e163 ">Insurance Policy Management User</td>

              </tr>
            </tbody>
          </table>

For the premium that’s calculated for the rate plan to roll up to policy, the Premium Frequency on the Insurance Policy record page must be selected with an appropriate value before creating a rate plan.

1. From an Insurance Policy or Insurance Policy Coverage record, on the Insurance Rate Plans related list, click **New**.
2. Select the frequency and type for the rate plan.
    
    Additional fields become available for input depending upon the option that you select in the Type field.
3. Populate the additional fields with appropriate values.
4. Select the applicable tier structures.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note The Tier field shows only the tiers configured for the rate plan type you selected. To change which tiers are available, see [Configure Preferences for Rate Plan Type](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_setup_policy_rate_plan_type.htm&release=264.0.0&type=5 "Select the fields to show for rate plan line items and the tiers to show for a rate plan type, and the rate plan commission type.").
5. Save your work.
    - To save your work without adding line items, click **Save**.
    - To save your work and add line items, click **Save & Add Line Items**.
6. Populate the fields for the selected rate plan type.
7. To view the premium amount, fee amount, or premium equivalent amount for each tier, as well as the respective total amount, click **Calculate**.
8. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note The fields that appear for each rate plan type are configured in the policy management setup.
    
    Save your work.

## Edit a Rate Plan Line Item

To make changes to an existing rate plan, edit the related line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118742e345">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118742e345 ">To use rate plan:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118742e345 ">Insurance Policy Management User</td>

              </tr>
            </tbody>
          </table>

1. From an Insurance Policy or Insurance Policy Coverage record, in the dropdown menu for the rate plan in the Insurance Rate Plans related list, click **Edit Line Items**.
2. Update the individual line items.
3. To view the premium amount for each tier and the total premium amount, click **Calculate**.
4. Save your work.