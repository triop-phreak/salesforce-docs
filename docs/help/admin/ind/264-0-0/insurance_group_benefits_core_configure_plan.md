---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49ac1b26f2e3553df44eff0c2110a7c4ca9dd3f8ca8177d8b120b5113f6dd8e1
title: Configure Plans and Coverages for Census Members Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_configure_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ee477bf12cb34de9183723af63abada3a4d3bc56a5c460741018387fffbaa00
description: Manage plan and coverage selections for primary members and dependents.
products:
  - Insurance
release: "264"
---
# Configure Plans and Coverages for Census Members Enrollment

Manage plan and coverage selections for primary members and dependents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d412945e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d412945e70 ">To configure plans for bulk enrollment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d412945e70 ">Digital Insurance Group Enrollment, Digital Insurance Group Enrollment Customer
              Community, and Digital Insurance Group Enrollment Partner Community</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d412945e70 ">To configure plans for individual enrollment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d412945e70 ">Digital Insurance Group Enrollment, Digital Insurance Group Enrollment Customer
              Community, and Digital Insurance Group Enrollment Partner Community</td>

          </tr>
        </tbody>
      </table>

This feature is available only when the Census Type is set to Enrollment.

1. Click the action menu for the member you want to configure plans and coverages, and then select **Configure Plan**.
    
    Based on the group class of the group census member you’ve selected, the eligible product category and corresponding plans are shown based on the information in contract group plans group class.
    
    If the group census was created from a quote, the plans and coverages carried forward from the quote, including member-specific overrides, are the starting point for the member's configuration. A contract group plan with a restrictive plan allocation for a group class is available only to members whose configuration provides the applicable eligibility. To learn more, see [How Bespoke Plan Configuration Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_plan_configuration.htm&release=264.0.0&type=5 "Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class.").
2. In the Configure Plan window, turn on the **Opt In** for the products you want to add. Then, select a plan from the dropdown for each product category.
3. To opt out of any plan, turn off **Opt In**.
    
    If a primary member choses to opt out of a product category, the corresponding dependent members can’t opt for that product category.
4. Click **Next**.
    
    You’ll see the selected products in individual tabs along with selected plans and a list of mandatory and optional coverages for each plan. For each of the coverages, the attributes and corresponding values are shown based on the configuration in the contract. You can opt in or opt out of the optional coverages using the Include Coverage toggle.
    
    If you have set the Execute Configuration Rules flag to true, then the product configuration rules are executed.
5. Repeat these steps for each plan section, and then save your changes.
6. To opt a dependent out of a plan that the primary member has opted for, click the action menu for dependent and select **Configure Plan**. Then turn off **Opt in** for the plan you want to opt out the dependent from.
    
    You can’t choose a plan that the primary member hasn’t opted for, but you can select a different set of optional coverage selections for a dependent.
7. Select the coverages for the selected plans and save your changes.

To learn how to add or update member benefits before policies are created, see [Configure Member Benefits Before Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_configure_member_benefits_before_enrollment.htm&release=264.0.0&type=5 "Add or update member-specific plans, coverages, and attributes in the enrollment census before policy creation, using the configuration carried forward from the quote as the starting point.").