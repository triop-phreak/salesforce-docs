---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b726de432bddcdfc7e08d81174be2ff78f14f3fd91c968de28325380d462ef3f
title: Automate Planned Gift Calculation in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_calculate_values_button_planned_gift.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_calculate_values_button_planned_gift.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb341a92e6f0805935cd7e7989072dd9385008a8cd883162045125ff1987bdd2
description: Add a button to the Planned Gift record page that recalculates present, deferred, and future values when you refresh planned gift data.
products:
  - Nonprofit
release: "264"
---
# Automate Planned Gift Calculation in Nonprofit

Add a button to the Planned Gift record page that recalculates present, deferred, and future values when you refresh planned gift data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12879e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d12879e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d12879e42 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12879e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12879e87 ">To update Fundraising settings and page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12879e87 ">
              <p style="margin-bottom:0;">FundraisingAccess permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12879e87 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12879e87 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you start, complete the [prerequisites for Gift Planning](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_prerequisites_for_gift_planning.htm&release=264.0.0&type=5 "Simplify the management of complex gift planning processes by turning on Gift Planning and Gift Agreements in Fundraising. To further improve the process, add related fields to the Fundraising page layouts. To keep gift values and gift types up-to-date, set up calculation and visualization for planned gift records.") and confirm that you have created your own active version of the Update Planned Gift When Expectancy Changes flow.

Planned gift automations calculate the present, future, and deferred future values based on data such as principal amount, net return rate, discount rate, term, and expectancy. When the Expectancy field changes, the Update Planned Gift When Expectancy Changes flow recalculates these values automatically. To easily recalculate the values when other fields change, configure a button on the planned gift record page that runs the Update Planned Gift screen flow.

1. From Setup, click **Object Manager**, and then find and select **Planned Gift**.
2. Select **Buttons, Links, and Actions**.
3. Click **New Button or Link**.
4. Enter these values in the fields for the button.
    1. Enter a label. For example, Calculate Values.
    2. The name is populated automatically.
    3. Select **Detail Page Button** as the display type.
    4. Confirm that **Display in new window** is selected as the behavior.
    5. Confirm that **URL** is selected as the content source.
    6. Use this flow URL for the button content.
        
        ```
        /flow/plndgiving__UpdatePlannedGift?plannedGiftId={!PlannedGift.Id }&retUrl=/{!PlannedGift.Id}
        ```
5. Select **Page Layouts**, and then click **Planned Gift Layout**.
6. Click **Buttons**, and then drag **Calculate Values** to the Planned Gift Detail section as a custom button.
7. Save your changes.

After you complete these steps, the **Calculate Values** button appears on planned gift record pages, where you can run the screen flow.