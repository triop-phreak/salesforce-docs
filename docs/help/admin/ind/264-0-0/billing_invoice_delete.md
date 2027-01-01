---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0be54afeb79129bb7af2fd593b3a03db39de77a5852ec49a04cc5cec71b60303
title: Delete Invoices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bac5696387124a96f095c9885b297bb496fa91ca4b46efef413bf5ed35574ef9
description: Delete invoices in Revenue Cloud to correct billing errors, remove duplicate invoices, or clean up invoice drafts.
products:
  - Revenue Cloud
release: "264"
---
# Delete Invoices

Delete invoices in Revenue Cloud to correct billing errors, remove duplicate invoices, or clean up invoice drafts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169600e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169600e72 ">To delete invoices:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169600e72 ">
              <p>Billing Admin permission set</p>
              <p> OR </p>
              <p style="margin-bottom:0;">If you have only the Billing Operations User
                permission set, you can delete invoices with a status of Draft or Canceled</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you delete an invoice with a status other than Draft or Canceled, clone the Billing Admin permission set and enable the Delete Invoice and Invoice Lines user permission.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_warning.png)

Warning Invoice deletion can cause data integrity issues.

1. From the App Launcher, find and select **Invoices**.
2. Open the Invoice record that you want to delete.
3. From the quick actions menu, click **Delete**.
4. Confirm the deletion.

After you delete an invoice, you can’t recover it. The invoice deletion also removes the related invoice lines and billing period items. If Billing can’t delete the invoice, an error message appears on the Invoice record.