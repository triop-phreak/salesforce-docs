---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34f175a8ef52a1094bceefef4c11770f8503ce986d20dd1e0ed8d6b5862aff14
title: Schedule Data Transform for Scoring (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_scoring_schedule_data_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_schedule_data_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ea5b38ca5cf2fb450f6d1866b598c91ccdbc3258063c5733bd08c8348e3e50a
description: After successfully installing the Invoice Risk Scoring app, schedule the data transform to compute risk scores on your latest open invoices.
products:
  - Revenue Cloud
release: "264"
---
# Schedule Data Transform for Scoring (Pilot)

After successfully installing the Invoice Risk Scoring app, schedule the data transform to compute risk scores on your latest open invoices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189640e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189640e72 ">To create and configure Invoice Risk Scoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189640e72 ">AI Accelerator User AND Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. From the Data 360 App Launcher, search for and select **AI Models**.
2. Locate and open your Invoice Risk Score model.
3. From More options, click **Data Transforms**.
    
    The Invoice Risk Scoring app creates two data transforms.
    
    - Training Data Transform (InvoiceRiskTrainingBDT): Trains the AI model on historical settled invoices
    - Scoring Data Transform (InvoiceRiskScoringBDT): Scores open invoices with non-zero balance
4. Click **Schedule** to configure the schedule.
5. Save the changes.