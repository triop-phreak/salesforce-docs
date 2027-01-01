---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe0c103e32a0552cad1d903aa91e7c3ca5242efa0a021a668225150e4eef3e06
title: Create a Copy Field Enrichment to Copy Risk Score from Data Model Object (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_scoring_copy_field_enrichment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_copy_field_enrichment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b35c1ccd84fa75c62f75094fd59aef87cd28095157feb79fc6a5c63c1a5a4f52
description: The Invoice Risk Scoring app computes risk scores in Data 360.
products:
  - Revenue Cloud
release: "264"
---
# Create a Copy Field Enrichment to Copy Risk Score from Data Model Object (Pilot)

The Invoice Risk Scoring app computes risk scores in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123268e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123268e72 ">To view enrichments in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123268e72 ">View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123268e72 ">To create or update enrichments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123268e72 ">Customize Application AND Data Cloud User AND Write Access to Data Action AND
              Write Access to Data Space Definition</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you enabled enhanced security data spaces, you also need the Customize Data Actions on the Dataspace Scope permission.

Create a [Data 360 Copy Field Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_copy_field_enrichment.htm&type=5&language=en_US) to copy the risk score from the Invoice Risk Scoring Data Model Object to the risk score field of the Invoice object in your Salesforce org.

1. From Setup, in the Quick Find box, find and select **Copy Field**.
2. On the Data 360 Copy Field Enrichments page, click **New**.
3. Configure the copy fields.
    
    - Data Space: The data space that you selected during Scoring Framework setup
    - Data 360 Object: Specify the name created during Invoice Risk Scoring installation. The object follows the naming pattern <AppName> InvoiceRiskScoringObject. For example, if you named the app IRS, the Data Model Object name is IRS InvoiceRiskScoringObject.
    - Target Object: Invoice
    - Data 360 Copy Fields: Invoice Risk Level
4. Map the invoice risk level to the invoice overdue risk indicator field.
5. Save the changes and start the sync.

After creating the enrichment, start the sync operation to begin copying risk score data from Data 360 to Salesforce Invoice records. The initial sync can take a few minutes depending on the number of invoices. Then, open an invoice record in posted status with a non-zero balance and verify that the risk score and risk level fields are populated.

The copy field enrichment runs on a schedule that aligns with your scoring data transform schedule. If you score invoices daily, schedule the enrichment to run shortly after the scoring completes.