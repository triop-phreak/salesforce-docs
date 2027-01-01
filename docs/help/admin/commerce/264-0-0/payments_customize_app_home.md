---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a0efc2001f55541211735c1681da0153ae89dce3b75c1aba4ba2fcc5f23ab35
title: View Payment Charts from the Payments Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_customize_app_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_customize_app_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93b5d6051c9671191810c5d57f14dcee35d6bfa2684fa349aedc742d64e53a81
description: You can customize the Home landing page to display charts that show a snapshot of your payments activity. You can access the entire report directly from the chart.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# View Payment Charts from the Payments Home Page

You can customize the Home landing page to display charts that show a snapshot of your payments activity. You can access the entire report directly from the chart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1560e57">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1560e57 ">To configure features in the Payments app: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1560e57 ">Customize application</td>

          </tr>
        </tbody>
      </table>

1. On the Payments app Home page, from Setup, select **Edit Page** to open the App Builder.
2. From the **Pages** dropdown menu, select **Payments Home Default** page.
3. To change an existing chart, select it, and in the Report Chart properties, click the **Report** field and choose a new report from the dropdown list.
4. To add a chart, drag the **Report Chart** component onto the page and modify the properties.
5. Save your changes, and exit the App Builder.

#### See Also

- [Salesforce Payments Monitoring](https://help.salesforce.com/s/articleView?id=commerce.payments_reports_intro.htm&type=5&language=en_US)