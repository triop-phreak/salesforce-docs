---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 155890f27aac40125e10c09e656b25f12ee32f64f3823dc0083f424a3fbf3ccd
title: Customize Lightning Pages to View Client Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_customize_pages_view_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_customize_pages_view_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4918d3bbe6787ae889fff57257465d674407cb2ac075f48ba4fb57c8262a4b7b
description: Stay on top of your client’s transaction trends by adding the FSCDataCloudCashFlowByCategory and FSCDataCloudShowIncomeExpenses Flexcards to the person and household account record pages.
products:
  - Financial Services
release: "264"
---
# Customize Lightning Pages to View Client Transactions

Stay on top of your client’s transaction trends by adding the FSCDataCloudCashFlowByCategory and FSCDataCloudShowIncomeExpenses Flexcards to the person and household account record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64739e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64739e67 ">To use <samp class="parmname">Data 360</samp> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64739e67 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin User </p>
              <p>OR</p>
              <p>Data Cloud for Financial Services Cloud User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Add the FSCDataCloudCashFlowByCategory Flexcard to the person and household account record pages.
    1. On the person account record page, go to Lightning App Builder.
    2. Drag the Flexcard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    3. In the Properties pane, in Flexcard Name, select the **FSCDataCloudCashFlowByCategory** Flexcard component.
    4. Save your changes.
    5. If your page is new, activate the page.
    6. Similarly, add the FSCDataCloudCashFlowByCategory Flexcard to the household account record page.
2. Add the FSCDataCloudShowIncomeExpenses Flexcard to the person and household account record pages.
    1. On the person account record page, go to Lightning App Builder.
    2. Drag the Flexcard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
    3. In the Properties pane, in Flexcard Name, select the **FSCDataCloudShowIncomeExpenses** Flexcard component.
    4. Save your changes.
    5. If your page is new, activate the page.
    6. Similarly, add the FSCDataCloudShowIncomeExpenses Flexcard to the household account record page.

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)