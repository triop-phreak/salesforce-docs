---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cff85b54835374d070810d45230f3f6fcdcc42512883c407ec27968a46a5946
title: Generate an Account Statement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_account_statement_generate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_account_statement_generate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5002ccb92ff8ed2beec6fc195eee2547aa712aa66bb8a9e7d38ad5980cfb1ed9
description: Use the Generate Account Statement quick action on an account to produce a PDF statement without leaving the page.
products:
  - Revenue Cloud
release: "264"
---
# Generate an Account Statement

Use the Generate Account Statement quick action on an account to produce a PDF statement without leaving the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d235299e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235299e75 ">To generate statement of account:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235299e75 ">
              <p>Billing Admin permission set</p>
              <p>Or</p>
              <p style="margin-bottom:0;">Billing Operations User permission set</p>
            </td>

          </tr>

          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235299e75 ">To use the account statement PDF:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235299e75 ">
              <p>DocGen User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

For the personas and permission sets for Omnistudio Document Generation, see [Personas and Permission Set Licenses for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_permission_set_licenses_for_omnistudio_docgen.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Before you generate account statements, turn on [Document Generation](https://help.salesforce.com/s/articleView?id=ind.billing_setup_document_generation.htm&release=264.0.0&type=5 "Before Billing can create PDF documents for invoices, invoice previews, account statements, and other custom documents, enable server-side and batch document generation, then turn on Document Generation in Billing Settings. Batch document generation is required to generate invoice PDF documents from an invoice batch run.") from Billing Settings.

1. From the App Launcher, find and select **Accounts**.
2. Open the account record that you want to generate the statement for.
3. Click **Generate Account Statement**.
4. Verify the primary account that you’re generating the statement for.
5. Select the related accounts to include in the statement.
6. Select the billing transactions to include by transaction type.
    
    By default, all invoices, credit memos, debit memos, payments, and refunds are selected.
7. Select a document template.
    
    If you don’t select a template, Billing uses the template on the billing profile, or the Default Account Statement Template when the billing profile doesn’t specify one.
8. Select the start date.
    
    The statement reflects the current outstanding balance and can’t calculate the balance for a past end date. Therefore, the end date defaults to today and can’t be changed.
9. Select how to sort the transactions, and select the sorting order.
10. Generate the statement.

The system generates the statement asynchronously. When processing completes, the PDF is saved in the Files related list on the account.