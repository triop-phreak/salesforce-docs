---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 599e971edbf2a15c649424e1d8560355a7a087664cf2245d0de47144b57fc88c
title: Generate Invoice Previews for Billing Schedule Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_preview_billing_schedule_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_preview_billing_schedule_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6a19f64c482d0bfde5a50c0af54fad1763670d22dde02a317077c80b5e516ff
description: Preview invoices for the next two billing periods of billing schedule groups.
products:
  - Revenue Cloud
release: "264"
---
# Generate Invoice Previews for Billing Schedule Groups

Preview invoices for the next two billing periods of billing schedule groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35643e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35643e75 ">To generate invoice previews:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35643e75 ">
              <p>You must have one of these permission sets: </p>
              <ul>
                <li>Billing Admin</li>

                <li>Billing Operations User</li>

                <li>Billing Customer Service</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Billing Schedule Group record that you want to generate an invoice preview for.
2. Go to Preview Invoices tab, select a preview date and the number of billing periods.
    
    The default preview date is the effective next billing date of the billing schedule group and the default number of billing periods is 1.
3. Click **Preview**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can't generate PDF documents for the invoice previews of billing schedule groups.

In the generated invoice previews, bundled products are shown in a hierarchy for up to five levels. This helps you distinguish bundled and independent products.

![Invoice\_preview\_template\_1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_invoice_preview_template_1.png)

![Invoice\_preview\_template\_2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_invoice_preview_template_2.png)