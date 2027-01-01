---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43fc073dea9e56ef88817f1b9500bcc25a19e74594ffb1129f750e182709ba0a
title: Customize Lightning Pages to View Client Income and Expenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_income_expenses_customize_lightning_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_income_expenses_customize_lightning_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5077427deef795344b650c6e3cbff523c05c62dc18ba975c11fa748f2f58a9a9
description: Stay on top of your client’s transaction trends by adding the FSCCashFlow and FSCCashFlow FlexCards to the person account, household, and party relationship group record pages.
products:
  - Financial Services
release: "264"
---
# Customize Lightning Pages to View Client Income and Expenses

Stay on top of your client’s transaction trends by adding the FSCCashFlow and FSCCashFlow FlexCards to the person account, household, and party relationship group record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d221434e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d221434e63 ">To use Income and Expenses for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d221434e63 ">
              <p>Financial Services Cloud Extension</p>
              <p>AND</p>
              <p>OmniStudio Users </p>
              <p>OR </p>
              <p style="margin-bottom:0;">OmniStudio Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Add the FSCCashFlow FlexCard to the person account record page.
    1. On the person account record page, go to Lightning App Builder.
    2. Drag the FlexCard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    3. In the Properties pane, select the **FSCCashFlow** FlexCard component in the FlexCard Name field.
    4. Save your changes.
    5. If your page is new, activate the page.
2. Add the FSCCashFlow FlexCard to the household account record page.
    1. On the household account record page, go to Lightning App Builder.
    2. Drag the FlexCard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    3. In the Properties pane, select the **FSCCashFlow FlexCard** component in the FlexCard Name field.
    4. Save your changes.
    5. If your page is new, activate the page.