---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2102b5b63d69d14094966349267cf279a978bec15bd8941cb2810dc418ac69b8
title: View Calculated Insights on an Account Page in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_viz_ci.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_ci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 346bf8ea57ddd62ad1573efa88cd5d61dfe772697bd431e60f9d30cf169f6e05
description: Sales and service managers at Weltschmarz Distributors can track key calculated insights on an Account record page in the Manufacturing app.
products:
  - Manufacturing
release: "264"
---
# View Calculated Insights on an Account Page in Manufacturing Cloud

Sales and service managers at Weltschmarz Distributors can track key calculated insights on an Account record page in the Manufacturing app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76160e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76160e72 ">To use <span>Data 360</span> for Manufacturing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76160e72 ">
              <p>Salesforce org: Manufacturing Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

An admin at Weltschmarz Distributors creates four calculated insights in Data 360 that measure different aspects of an account’s performance.

- Sales Agreement Compliance Score By Account
- Profit Margin From Account
- Retention Score By Account
- Customer Satisfaction Score By Account

To help sales and service managers view these calculated insights, the admin must add the DataCloudVisualizationCalculatedInsightsParentCard to the account record page, and specify the card properties.

1. From the App Launcher, find and select **Manufacturing**.
2. Open an Account record page.
3. Click **Setup** and then click **Edit Page**
4. Drag the **Flexcard** component to the page layout.
5. On the Component Properties panel, for Flexcard Name, enter DataCloudVisualizationCalculatedInsightsParentCard.
6. Specify the properties of the first calculated insight.
    1. For Calculated Insight 1 Name, enter Sales\_Agreement\_Compliance\_Score\_By\_Account\_\_cio.
    2. For Calculated Insight 1 Display Name, enter Sales Agreement Compliance Score.
    3. For Calculated Insight 1 Help Text, enter The score of an account’s compliance to the committed orders in all its sales agreements..
7. Specify the properties of the second calculated insight.
    1. For Calculated Insight 2 Name, enter Profit\_Margin\_From\_Account\_\_cio.
    2. For Calculated Insight 2 Display Name, enter Profit Margin.
    3. For Calculated Insight 2 Unit of Measure, enter %.
    4. For Calculated Insight 2 Help Text, enter The percentage of profit earned from each account..
8. Specify the properties of the third calculated insight.
    1. For Calculated Insight 3 Name, enter Retention\_Score\_By\_Account\_\_cio.
    2. For Calculated Insight 3 Display Name, enter Retention Score.
    3. For Calculated Insight 3 Help Text, enter This score evaluates the likelihood of an account staying with the company over a period of time..
9. Specify the properties of the fourth calculated insight.
    1. For Calculated Insight 4 Name, enter Customer\_Satisfaction\_Score\_By\_Account\_\_cio.
    2. For Calculated Insight 4 Display Name, enter Customer Satisfaction Score.
    3. For Calculated Insight 4 Help Text, enter The level of satisfaction each account has with the company's products or services..
10. Save your changes.

Sales and service managers can view the calculated insights for an account on the account record page.