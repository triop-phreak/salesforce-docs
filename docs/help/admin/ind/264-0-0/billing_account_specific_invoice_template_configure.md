---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 082423cc3425334cf3036909b6f7154fa64efd4e15dcaa1cdbef9d112fd1dc81
title: Generate Individual Invoice PDF Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_account_specific_invoice_template_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_account_specific_invoice_template_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3df2775c2cc2cb9e698bcd27aa4aa65734f3432df3c32f5be6a93da1da8f764
description: Generate a PDF document for an invoice directly from the invoice record. Provide billing profile-specific individual invoice documents without waiting for invoice batch runs.
products:
  - Revenue Cloud
release: "264"
---
# Generate Individual Invoice PDF Documents

Generate a PDF document for an invoice directly from the invoice record. Provide billing profile-specific individual invoice documents without waiting for invoice batch runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106393e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106393e75 ">To create and generate invoice PDF documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106393e75 ">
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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Before generating invoice PDF documents, review the [default limits for document generation requests](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_hourly_and_daily_org_limits_eight.htm&language=en_US) and [the process for increasing the maximum number of content versions that are published per day](https://help.salesforce.com/s/articleView?id=000386874&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

To access DocGen records, add yourself to the DocGen Document Template Library and have one of the required permissions.

1. From the App Launcher, find and select **Invoices**.
2. Open a draft or posted invoice for which you want to generate a document.
3. Click **Generate Invoice Document**.
    
    Preview the invoice document in the Generate Invoice Document window. If necessary, download a local copy of the invoice document. Regenerate the invoice document as needed.

Billing selects the appropriate invoice template based on this resolution order:

- If the invoice has a billing profile with an invoice document template, Billing uses that template.
- If the invoice’s billing profile lacks an invoice document template, Billing uses the default template from the billing account’s billing profile.
- If neither is available, Billing uses the default invoice document template defined for the Salesforce org.