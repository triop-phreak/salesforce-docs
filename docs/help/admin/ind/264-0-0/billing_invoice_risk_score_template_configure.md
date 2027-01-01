---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b9a9f607467a91802ead901c714a3688d75947a7769e653ad1d3348d76c3f78
title: Configure the Scoring Framework Template (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_score_template_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_score_template_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83267388c2b24253f2a7a19caa6948d19d1177ad2c92c23548212fc5420eb33a
description: After you configure the scoring framework template, set up the predictive AI model by defining the data space, training data, risk score thresholds, and input features.
products:
  - Revenue Cloud
release: "264"
---
# Configure the Scoring Framework Template (Pilot)

After you configure the scoring framework template, set up the predictive AI model by defining the data space, training data, risk score thresholds, and input features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232541e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232541e74 ">To create and configure Invoice Risk Scoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232541e74 ">AI Accelerator User AND Scoring Framework Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. From Setup, in the Quick Find box, find and select **Scoring Framework**.
2. Open the Invoice Risk Scoring template.
3. Select the data space where you want to create the data stream for invoice risk scoring. Select default if you don't have any custom data space.
4. Select **Invoice (STANDARD)** as the Data Model Object.
    
    This determines which invoice data the model uses for training and scoring.
5. Configure Risk Score Thresholds.
    
    The thresholds determine how risk scores are categorized into Low, Medium, and High risk levels.
    
    - Set up the medium threshold value. The default value is 0.3.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note Invoices with risk scores less than or equal to this value are classified as low risk. Invoices with risk scores greater than this value are classified as medium or high risk.
    - Set up the high threshold value. The default value is 0.7.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note Invoices with risk scores greater than this value are classified as high risk. Invoices with risk scores between the medium and high thresholds are classified as medium risk.
    
    For example, with the default thresholds set to Medium: 0.2 and High: 0.8, a risk score of 0.15 is classified as low risk. A risk score of 0.5 is classified as medium risk, while a risk score of 0.85 is classified as high risk.
6. If needed, configure the [filter training and scoring data](https://help.salesforce.com/s/articleView?id=ind.configure_training_and_scoring_datasets.htm&type=5&language=en_US).
7. Select at least two fields from predefined fields or invoice custom fields that act as input for your scoring model.
    
    Predefined fields are standard invoice fields optimized for risk prediction. Invoice custom fields are business-specific fields used for risk assessment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Input features are invoice attributes used by the AI model to predict payment risk. Select features from predefined and custom fields that are strong indicators of payment behavior in your business, as more relevant features improve prediction accuracy.
8. If needed, use debug configuration settings to troubleshoot installation issues.
    
    Enable **Save Assets** to keep successfully installed components if the installation fails. By default, all changes are rolled back if the installation fails.
9. Review and activate the framework.

The system starts creating the Invoice Risk Scoring app, which includes generating data transforms for training and scoring, training the AI model on historical invoice data, and deploying the model for scoring, with an expected duration of 15–20 minutes. During this process, it automatically runs model training, creates data transforms, and deploys the AI model for scoring readiness.

## Verify Installation

1. From Setup, in the Quick Find box, find and select **App Hub**.
2. Check the installation status of your Invoice Risk Scoring app.

## View the AI Model

1. From the Data 360 App Launcher, search for and select **AI Models**.
2. Locate and open your Invoice Risk Score model.
3. Review the model details: training status, model accuracy metrics, input features used, and last training date.

## Troubleshooting

1. From Setup, in the Quick Find box, find and select **App Install History**.
2. Locate your Invoice Risk Scoring app installation attempt.
3. Review the failure details and error messages.