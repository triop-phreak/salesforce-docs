---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67c86f49613c884ddc6ab79d7521833ccd45ee294fe079410d4e0651f9a95f73
title: Create Use Case for AI Accelerator (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_scoring_ai_accelerator_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_ai_accelerator_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 283c652a91419e2c80359474b3075f755cc2b4b748bf556424d8b72ae2c4a17e
description: After configuring the Scoring Framework and creating the Copy Field Enrichment, create and configure a machine learning use case in AI Accelerator. The AI Accelerator use case connects the trained Invoice Risk Score model to your Salesforce org so that risk predictions are accessible on invoice records.
products:
  - Revenue Cloud
release: "264"
---
# Create Use Case for AI Accelerator (Pilot)

After configuring the Scoring Framework and creating the Copy Field Enrichment, create and configure a machine learning use case in AI Accelerator. The AI Accelerator use case connects the trained Invoice Risk Score model to your Salesforce org so that risk predictions are accessible on invoice records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46215e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46215e72 ">To view enrichments in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46215e72 ">View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46215e72 ">To create or update enrichments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46215e72 ">Customize Application AND Data Cloud User AND Write Access to Data Action AND
              Write Access to Data Space Definition</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. From Setup, in the Quick Find box, find and select **AI Accelerator**.
2. Click **New** to create a use case.
3. Use the more option to edit the use case to configure it.
4. Select **Einstein on Data Cloud** as the Prediction Platform.
    
    The Invoice Risk Score model is built and trained in Data 360, so AI Accelerator looks for predictions there.
5. For Prediction, select **Already Generated**.
6. In the Scoring Field section, configure these fields.
    
    |  |  |
    | --- | --- |
    | Predicted Overdue | Predicted Date Invoice Overdue |
    | Risk Level | Invoice Risk Score |
    
    These fields are the model outputs that surface on the Invoice record—the predicted overdue date and the High, Medium, or Low risk classification.
7. For Reference Record Field, select the **InvoiceRiskScoringObject** and set the field to Invoice ID.
    
    This action links each Data 360 prediction row to the correct Invoice record.
8. Enter a Prediction Label Template.
    
    A prediction label template is a display string that tells AI Accelerator how to present the prediction result to users on the Invoice record. It typically combines static text with dynamic field values.
9. In the Use Case Model section, select the Invoice Risk Score model created during Scoring Framework setup.
10. Save the changes.