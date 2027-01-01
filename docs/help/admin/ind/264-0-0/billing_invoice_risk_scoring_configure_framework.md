---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ee526adb898d1cdb8405f86cfdf9ebc379fd8e921f03de0cca0017d1a03c7a9
title: Configure Scoring Framework (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_scoring_configure_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_configure_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13247a0569746e6ff1a450968eb889619164f4a25511685e3ef2fa4f39c75df1
description: Use the prebuilt Scoring Framework configuration template type to install and configure the scoring app. This app creates and trains the Predictive AI model to project invoice risk levels.
products:
  - Revenue Cloud
release: "264"
---
# Configure Scoring Framework (Pilot)

Use the prebuilt Scoring Framework configuration template type to install and configure the scoring app. This app creates and trains the Predictive AI model to project invoice risk levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96978e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96978e72 ">To create and configure Invoice Risk Scoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96978e72 ">AI Accelerator User AND Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. From Setup, use the Quick Find box to find and select **Scoring Framework**.
2. Click **New Template Configuration**.
3. Select **Invoice Risk Scoring** as the template configuration type.
4. Enter a label for the template configuration.
5. Select **Train and Deploy** model mode to start scoring open invoices immediately.
6. Save the changes.