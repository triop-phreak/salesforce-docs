---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e12b9919b937359826338e3f066d945e351e6d910fed88354bfc9d152e219159
title: Define Invoice Grouping on a Billing Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_schedule_invoice_grouping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_schedule_invoice_grouping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28db651e40b48445344657492c7c77a1bba71d897bd5dfb495811be048ebf30e
description: Generate grouped or split invoices by configuring default, custom, or billing schedule group types on billing schedules.
products:
  - Revenue Cloud
release: "264"
---
# Define Invoice Grouping on a Billing Schedule

Generate grouped or split invoices by configuring default, custom, or billing schedule group types on billing schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213001e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e62 ">To edit billing schedules:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e62 ">
              <p>Billing Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>
          </tr>
        </tbody>
      </table>

On the billing schedule, define the invoice grouping type. Consolidated or individual invoice records are created based on the invoice grouping type.

1. From the App Launcher, find and select **Billing Schedule Groups**.
2. Open the billing schedule group that your billing schedule belongs to.
3. Go to the Billing Schedules related list and open the billing schedule.
4. On the Detail tab of the Billing Schedule record, go to the Invoice Group Information section and select an invoice group type:
    - To generate a consolidated invoice based on the default group, select **Default**. The billing account, bill-to-contact, billing arrangement, currency ISO code, payment term, tax engine, legal entity, and saved payment method of the billing schedule group make up the default group.
    - To generate a separate invoice for the billing schedule, select **Billing Schedule**.
    - To generate a consolidated invoice based on your own grouping criteria, select **Custom**.
5. If you select Custom as the invoice group type, enter a custom invoice group key.
    
    The custom invoice group key isn't case-sensitive. The key can be contract number, purchase order number, account, legal entity, or your own value. Consolidated invoices are generated when the billing schedules have the same default group and custom invoice group key. While grouping invoices during invoice generation process, the default group is considered first, followed by the custom invoice group key.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A billing operations user selects specific invoice group types for five billing schedules of an order.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213001e151">Billing Schedules</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213001e154">Invoice Group Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d213001e157">Custom Invoice Group Key</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Billing Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e151 ">Billing Schedule 1</td>

                <td data-label="Invoice Group Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e154 ">Default</td>

                <td data-label="Custom Invoice Group Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e157 ">
                  <p style="margin-bottom:0;">—</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Billing Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e151 ">Billing Schedule 2 </td>

                <td data-label="Invoice Group Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e154 ">Billing Schedule</td>

                <td data-label="Custom Invoice Group Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e157 ">
                  <p style="margin-bottom:0;">—</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Billing Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e151 ">Billing Schedule 3</td>

                <td data-label="Invoice Group Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e154 ">Custom</td>

                <td data-label="Custom Invoice Group Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e157 ">00000101 [Contract Number]</td>

              </tr>
              <tr class="">
                <td data-label="Billing Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e151 ">Billing Schedule 4</td>

                <td data-label="Invoice Group Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e154 ">Default</td>

                <td data-label="Custom Invoice Group Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e157 ">
                  <p style="margin-bottom:0;">—</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Billing Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e151 ">Billing Schedule 5</td>

                <td data-label="Invoice Group Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e154 ">Custom</td>

                <td data-label="Custom Invoice Group Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d213001e157 ">00000101 [Contract Number]</td>

              </tr>
            </tbody>
          </table>

Three separate invoices are generated based on the Invoice Group Type field, and the Custom Invoice Group Key field:

- A consolidated invoice is generated for Billing Schedule 1 and Billing Schedule 4 because both of them have the same default invoice group.
- A separate invoice is generated for Billing Schedule 2 because its invoice group type is Billing Schedule, which results in generating an individual invoice.
- A consolidated invoice is generated for Billing Schedule 3 and Billing Schedule 5 because both of them have the same default invoice group and custom invoice group key.