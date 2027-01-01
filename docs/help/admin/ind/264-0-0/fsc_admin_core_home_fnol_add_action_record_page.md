---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d571774e5216cb72ce6030018aa499decf17f6d83d0d4bb6ffb3fa119e2ef5e
title: ​​Add the Report First Notice of Loss for Homeowners Action to the Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_home_fnol_add_action_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_add_action_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96d0bec9f02c9c13fb7dab2890dee1267e85fb768e23905f9e31c97e7f0b3f39
description: Add the Report First Notice of Loss for Homeowners action launcher component to the account page layout to give your users quick access to the Report First Notice of Loss for Homeowners Omniscript.
products:
  - Financial Services
release: "264"
---
# ​​Add the Report First Notice of Loss for Homeowners Action to the Account Page

Add the Report First Notice of Loss for Homeowners action launcher component to the account page layout to give your users quick access to the Report First Notice of Loss for Homeowners Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d278578e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d278578e69 ">To add an action to the account page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d278578e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, click **Object Manager**.
2. In the Quick Find box, enter Account, and then select **Account**.
3. Click **Lightning Record Pages**, and select **Account Record Page**.
4. Click **Edit**.
5. On the Components tab, add **Action Launcher** to the record page.
6. In the properties pane, select the action launcher deployment that you created when you [created the Report First Notice of Loss for Homeowners Action](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_create_action.htm&release=264.0.0&type=5 "Create an action launcher deployment that uses the service process template to give your users quick access to the First Notice of Loss for Homeowners Omniscript. If you have an existing action launcher deployment, add the First Notice of Loss for Homeowners Omniscript to it.").
7. Save your changes.