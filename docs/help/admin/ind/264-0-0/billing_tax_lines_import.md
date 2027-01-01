---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5030769b0503f5a1e721cfaf75c769a8d924097eff35d30141c7c0f71baca023
title: Import External Tax Lines into Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_lines_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_lines_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 635c80b75cfc0cd9ff46ada16b9df333d4b944782130ba75812c570ef3c5e9fe
description: Bring in the tax amounts calculated by an external system for draft invoices.
products:
  - Revenue Cloud
release: "264"
---
# Import External Tax Lines into Billing

Bring in the tax amounts calculated by an external system for draft invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59146e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59146e72 ">To export and import Invoice Line Tax records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59146e72 ">Billing Admin OR Billing Operations User permission set</td>

          </tr>
        </tbody>
      </table>

1. Create draft invoices for order products having Is Taxable set to false on tax treatments.
    
    See [Create Tax Policies and Treatments](https://help.salesforce.com/s/articleView?id=ind.billing_tax_policies_and_treatments_create.htm&release=264.0.0&type=5 "Create tax policies and their treatments to define the tax calculation for your invoices.") and [Generate Invoices in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_generation.htm&release=264.0.0&type=5 "Schedule invoice runs to generate invoices from billing schedules or generate invoices directly from accounts or orders. Create standalone invoices or import invoices from an external system.").
2. Use a data extraction tool to export the required Invoice Line fields.
    
    The external tax system uses this data to calculate taxes.
3. Import the calculated Invoice Line Tax records into Billing.
    
    The external tax system must provide a CSV file that includes the mandatory fields such as TaxTransactionNumber, TaxAmount, TaxRate, TaxName, TaxCode, TaxEffectiveDate, InvoiceLine, TaxDocumentNumber, TaxExemptAmount, and TaxProcessingStatus. The TaxProcessingStatus field in your import CSV file must be set to Posted. See [Prepare a CSV File for Import](https://help.salesforce.com/s/articleView?id=ind.csv_file_import.htm&type=5&language=en_US).
4. Verify that the imported invoice line taxes are associated with the correct invoice lines.
    
    You can modify or delete the imported invoice line taxes before posting the invoice.
5. Post the corresponding invoices.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Here's a sample CSV file for invoice line tax. Make sure to include the mandatory fields along with any additional fields you need.

        
| InvoiceLineId | LegalEntityId | TaxAmount | TaxCode | TaxDocumentNumber | TaxExemptAmount | TaxName | StartDate | EndDate |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5TVSG0000007l0b4AA | 0fwSG000000TwwfYAC | 50 | PA020111 | 3ttDU00000002Fr\_Debit-4wADU0000002aH22AI | 0 | T1234 | 2025-03-21 | 2025-03-31 |
| 5TVSG0000007l0c4AA | 0fwSG000000TwwfYAC | 30 | PA020111 | 3ttDU00000002Fr\_Debit-4wADU0000002aH22AI | 0 | T1234 | 2025-03-21 | 2025-03-31 |