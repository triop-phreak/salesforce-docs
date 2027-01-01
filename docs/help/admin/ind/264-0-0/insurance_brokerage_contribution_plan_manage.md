---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 705208e213c979975f66caad97e2b2e6f54f911ac4a26516d5e453a1d352e175
title: Manage Contribution Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_contribution_plan_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_contribution_plan_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a929172e3db090607cd4149df37af8df699e8e363b3783d2c97853464d303a7b
description: Create an insurance contribution plan on the policy record and edit contribution plan line items as needed.
products:
  - Insurance
release: "264"
---
# Manage Contribution Plans

Create an insurance contribution plan on the policy record and edit contribution plan line items as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d366957e75">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d366957e75 ">To use contribution plan:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d366957e75 ">Insurance Policy Management User</td>

            </tr>
          </tbody>
        </table>

## Create Contribution Plan and Line Items

Create an insurance contribution plan for an insurance policy to determine the amount the employer charges the employee for the insurance coverage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d366957e165">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d366957e165 ">To use contribution plan:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d366957e165 ">Insurance Policy Management User</td>

              </tr>
            </tbody>
          </table>

1. From an Insurance policy record page, on the Insurance Contribution Plans related list, click **New**.
2. Enter the required details.
    
    | Field Name | Description |
    | --- | --- |
    | Name | The name of the plan. |
    | Isnurance Policy | The insurance policy that the specific contribution plan applies to. |
    | Insurance Policy Coverage | The insurance policy coverage that the specific contribution plan applies to. |
    | Non Contributory | Indicates whether the employee contributes to the plan. |
    | Pre Tax | Indicates whether the contribution is pre tax. |
    | Contribution Frequency | Specifies the contribution frequency. |
    | Additional Information | Additional information about the contribution plan. |
    | Group Class | The group class of employees that's associated with the contribution plan. Only the group classes that are [mapped to the Insurance Benefits Eligibility definitions](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_benefit_eligibility_group_class_define.htm&release=264.0.0&type=5 "To provide more granular benefit options to your users when they use group classes, map the Insurance Benefits Eligibility definitions on an Insurance Policy or Insurance Policy Coverage record to the relevant group classes.") on an Insurance Policy are available to be associated with the contribution plan. |
    | Tier Structure | Specifies the employee tier that's associated with a specific contribution plan. |
    
    For the Group Class field, only the group classes that are [mapped](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_benefit_eligibility_group_class_define.htm&release=264.0.0&type=5 "To provide more granular benefit options to your users when they use group classes, map the Insurance Benefits Eligibility definitions on an Insurance Policy or Insurance Policy Coverage record to the relevant group classes.") to the Insurance Benefits Eligibility definitions on an Insurance Policy are available to be associated with the contribution plan.
3. Click **Save & Add Line Items**.
    
    The contribution plan and its line items are created and an Edit Contribution Plan Line Items window opens.
4. Enter the contribution amount and premium percent for each line item.
5. Save your changes.

## Edit Contribution Plan Line Items

To update an existing contribution plan, edit the associated line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d366957e413">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d366957e413 ">To use contribution plan:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d366957e413 ">Insurance Policy Management User</td>

              </tr>
            </tbody>
          </table>

1. From an Insurance Policy or Insurance Policy Coverage record, on the Insurance Contribution Plans related list, from the dropdown menu for the contribution plan, click **Edit Line Items**.
2. Update the Amount and Premium Percent fields for individual line items.
3. Save your changes.