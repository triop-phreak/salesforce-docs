---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c2ba7a90b32abe9ea89dfd9f1ff2520de4a4f8d41e79926db48ac1007809f88
title: Turn On PDF Document Generation for Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c90a599b2daf4ed3982b60469cc6ed65bcc2945928a63ceb2d9216366584f15
description: Before Billing can create PDF documents for invoices, invoice previews, account statements, and other custom documents, enable server-side and batch document generation, then turn on Document Generation in Billing Settings. Batch document generation is required to generate invoice PDF documents from an invoice batch run.
products:
  - Revenue Cloud
release: "264"
---
# Turn On PDF Document Generation for Billing

Before Billing can create PDF documents for invoices, invoice previews, account statements, and other custom documents, enable server-side and batch document generation, then turn on Document Generation in Billing Settings. Batch document generation is required to generate invoice PDF documents from an invoice batch run.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209512e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209512e71 ">To enable Billing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209512e71 ">Billing Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209512e71 ">To enable Document Generation Settings and to create, view, or edit document
              templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209512e71 ">DocGen Designer permission set</td>

          </tr>

          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209512e71 ">To generate PDF documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209512e71 ">
              <p>DocGen User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before turning on Document Generation for Billing, turn on [Design Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_enable_design_document_templates_in_salesforce.htm&language=en_US).

For the personas and permission sets for Omnistudio Document Generation, see [Personas and Permission Set Licenses for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_permission_set_licenses_for_omnistudio_docgen.htm&language=en_US).

1. From Setup, in the Quick Find box, enter document generation, and then select **Document Generation Settings**.
2. Click the arrow corresponding to the document generation setting, and then select **Edit**.
    
    If your org doesn’t have a Document Generation Setting record, create one. See [Enable Server-Side Document Generation Setting for the Omnistudio Package](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&language=en_US). Then edit the record and continue with these steps.
3. Turn on **Enable Server-Side Document Generation** and **Enable Batch Document Generation**.
    
    Enable Batch Document Generation is required to generate invoice PDF documents from an invoice batch run.
4. Click **Continue**.
5. From Setup, in the Quick Find box, enter Billing, and then select **Billing Settings**.
6. Turn on **Document Generation**.
    
    The Default Invoice Template, Default Invoice Preview Template, and Default Account Statement Template document templates are preselected as the default templates for generating invoice PDF documents, invoice preview PDF documents, and account statements.

After you turn on document generation, you or your Billing Operations users can [generate invoice PDF documents](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_document_generation_batch_and_single.htm&release=264.0.0&type=5 "After invoices are generated, manage invoice document templates, and then generate PDF documents for a batch of invoices or for an individual invoice."), [generate invoice previews](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_preview_create.htm&release=264.0.0&type=5 "Preview invoices for the next two billing periods of orders and accounts. Generate and download PDF documents of the invoice previews."), and [account statements](https://help.salesforce.com/s/articleView?id=ind.billing_account_statement.htm&release=264.0.0&type=5 "Account statements consolidate billing activity for accounts over a time period so customers see transactions and outstanding balances in one statement.").

You can clone and customize the Default Invoice Template, Default Invoice Preview Template, Default Account Statement Template, or Sample Invoice Template document templates, or create your own document templates, and then select the custom document templates as the default ones.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

When your Salesforce org upgrades to Summer ’25 or a later release, to view the preselected Default Invoice Preview Template document template, your Billing admin must complete the one-time task of turning off Document Generation for Billing and turning it on again.

#### See Also

- [Enable Design Document Templates in Salesforce Setting](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_enable_design_document_templates_in_salesforce.htm&language=en_US)
- [Enable Server-Side Document Generation Setting for the Omnistudio Package](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&language=en_US)
- [Enable Document Generation Batch Process](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_document_generation_batch_process.htm&language=en_US)
- [Generate a Batch of Invoice PDF Documents](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_document_generation_batch.htm&release=264.0.0&type=5 "After a batch of draft or posted invoices are generated by an invoice batch run, generate PDF documents for those invoices.")
- [Default Document Template to Generate Invoice PDF Documents](https://help.salesforce.com/s/articleView?id=ind.billing_document_generation_default_invoice_template.htm&release=264.0.0&type=5 "After your Billing admin turns on Document Generation for Billing, immediately generate bulk PDF documents for invoices by using the default document template that's preselected.")
- [Default Document Template to Generate Invoice Preview PDF Documents](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_preview_default_template.htm&release=264.0.0&type=5 "After your Billing admin turns on Document Generation for Billing, immediately generate PDF documents for invoice previews by using the default document template that's preselected.")
- [Clone a Document Template](https://help.salesforce.com/s/articleView?id=ind.doc_gen_clone_a_document_template_392679.htm&language=en_US)
- [Create a Microsoft Word or Microsoft PowerPoint Template for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_foundation_ms_word_or_ms_powerpoint_template.htm&language=en_US)