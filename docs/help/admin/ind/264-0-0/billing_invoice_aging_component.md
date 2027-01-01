---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24f369342811ae18bdd0ab67438f79e2856a9dcd2eece67898d553e6e9b3aa9f
title: Add Invoice Aging for Account to an Account or Order Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_aging_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_aging_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b2fd2f9c8295d2663abba194ec4b03e93750bfd9efadb7a0448d86e50c00ac6
description: Add the Invoice Aging for Account component to an Account or Order page in Lightning App Builder. Sales reps and accounts receivable teams then see overdue invoices, aging buckets, and average invoice age without opening individual invoice records.
products:
  - Revenue Cloud
release: "264"
---
# Add Invoice Aging for Account to an Account or Order Page

Add the Invoice Aging for Account component to an Account or Order page in Lightning App Builder. Sales reps and accounts receivable teams then see overdue invoices, aging buckets, and average invoice age without opening individual invoice records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87959e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87959e73 ">To add the Invoice Aging for Account component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87959e73 ">Customize Application</td>


          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87959e73 ">To view invoice aging summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87959e73 ">
              <p>Billing Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

The Invoice Aging for Account component shows an aging summary of account invoices so that sales reps and accounts receivable teams can prioritize collections. On an Order page, the component shows aging data for the associated account. See [Invoice Aging Summaries on Accounts and Orders](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_aging.htm&release=264.0.0&type=5 "See an aging summary of account invoices so that sales reps and accounts receivable teams can prioritize collections without opening each invoice. The Invoice Aging for Account component shows invoice counts, overdue invoices, aging buckets, and average and maximum invoice age on Account and Order pages.").

1. Open an Account or Order record.
2. From Setup, select **Edit Page**.
3. From the Lightning App Builder components palette, drag **Invoice Aging for Account** onto the page canvas.
4. Save your changes, then activate the page.
5. To change the bucket duration, select **Customize Bucket Size** from the actions menu on the **Invoice Aging for Account** component, enter a value in the **Days per Bucket** field, and then save your changes.