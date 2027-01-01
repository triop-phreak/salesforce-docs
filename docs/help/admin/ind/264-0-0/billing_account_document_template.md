---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50fc7512e5a274dd9af509b2b6d43accd6cab26a625acecf58b1fd9826a8d0b1
title: Assign an Invoice Document Template to a Billing Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_account_document_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_account_document_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d403fed2c4a397abb840884cf83c7af11e67a4296a6d7ea4bf3c96eda95e24c9
description: Give an account its own invoice PDF by assigning a document template to its billing profile. Billing uses that template for batch and individual invoice PDFs.
products:
  - Revenue Cloud
release: "264"
---
# Assign an Invoice Document Template to a Billing Profile

Give an account its own invoice PDF by assigning a document template to its billing profile. Billing uses that template for batch and individual invoice PDFs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196787e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196787e75 ">To assign an invoice document template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196787e75 ">
              <p>Billing Admin permission set OR Billing Operations User permission
                set</p>
              <p>AND</p>
              <p>DocGen User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">DocGen Designer permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Billing Accounts**.
2. Open the billing account.
3. Select the invoice template to use for the account.
4. Save your changes.

Batch and individual invoice PDFs use the billing profile template in the same resolution order. See [Generate Individual Invoice PDF Documents](https://help.salesforce.com/s/articleView?id=ind.billing_account_specific_invoice_template_configure.htm&release=264.0.0&type=5 "Generate a PDF document for an invoice directly from the invoice record. Provide billing profile-specific individual invoice documents without waiting for invoice batch runs.").