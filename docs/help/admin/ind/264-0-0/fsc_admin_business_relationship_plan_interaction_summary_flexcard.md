---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e300e4e0bfb3f73c80d9a3aa214fa17b4f0e5454cc2c0150ac11028f08148d9
title: Add Interaction Summary Flexcard to Account Plan Objective Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_interaction_summary_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_interaction_summary_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 913b78dece8368b30b47d6842635fdf6cb15e3d882009592ba86b3bfbef1069d
description: Enable Relationship Managers to quickly get an overview of their client meetings and to generate a summary by adding the FSCInteractionSummary Flexcard to the account plan objective record page.
products:
  - Financial Services
release: "264"
---
# Add Interaction Summary Flexcard to Account Plan Objective Record Page

Enable Relationship Managers to quickly get an overview of their client meetings and to generate a summary by adding the FSCInteractionSummary Flexcard to the account plan objective record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have FSC Sales &amp; Service license or the FSC Sales license and Einstein for Sales Add-On enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d305653e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d305653e60 ">To modify pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d305653e60 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. In the Quick Find box, enter Account Plan Objective, and then select **Account Plan Objective**.
3. Click **Lightning Record Pages**, and then select **Account Plan Objective Record Page**.
4. Click **Edit**.
5. In Lightning App Builder, locate the Flexcard component and drag it onto an appropriate spot on your page layout.
6. Select the Flexcard component that you placed on the page.
7. In the component properties pane, find and select **FSCInteractionSummary** in the Flexcard Name field.
8. Save your changes, and then activate the page, if necessary.