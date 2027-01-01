---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d8468206329b567d523c1865996fa1a45f714a7220218b3a4454f689e0cce7f
title: View Invoice Risk Scores (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_scoring_view_scores.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_view_scores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4acf24ba69e7251e1d2302c7c4896f9de054ee62925e8bcda886f0fe382630cd
description: After configuring Invoice Risk Scoring, you can view the predicted risk scores and risk levels on invoice records.
products:
  - Revenue Cloud
release: "264"
---
# View Invoice Risk Scores (Pilot)

After configuring Invoice Risk Scoring, you can view the predicted risk scores and risk levels on invoice records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202099e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202099e72 ">To view invoice risk scores:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202099e72 ">
              <p>Billing Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Billing Operations User
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Use the AI Accelerator Card component to view risk scores on invoice records. After your Billing Admin adds the component to the Invoice record page in the Lightning App Builder, select the use case definition and model name, and then set the threshold score to 0.

Invoice includes two fields for displaying risk score predictions.

- Risk Score: A numeric value representing the likelihood of delayed or non-payment. Higher scores indicate greater risk.
- Risk Level: A text value that categorizes the risk as Low, Medium, or High. The thresholds that you configured during setup determine the risk level.

1. From the App Launcher, find and select **Invoices**.
2. Open the invoice record that you want to review.
3. Review the risk score information displayed for the invoice record.