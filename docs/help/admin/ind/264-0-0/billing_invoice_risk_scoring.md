---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be04a8902976beebe4c58d4dd408249fbce406371116a4bd024e59d80e37ddc3
title: Set Up Invoice Risk Scoring to Predict Risk Scores for Invoices (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_risk_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76ee4072884d7c753c3d27046c541c6dd7a26d9ffcc02830e88b1c4e3a4c62d0
description: A risk score for an invoice predicts the likelihood that payment for an open invoice is delayed beyond its due date. The score estimates the probability of late payment based on patterns and signals such as historical payment behavior, invoice aging, outstanding balances, customer payment trends, dispute history, and other relevant account characteristics.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Invoice Risk Scoring to Predict Risk Scores for Invoices (Pilot)

A risk score for an invoice predicts the likelihood that payment for an open invoice is delayed beyond its due date. The score estimates the probability of late payment based on patterns and signals such as historical payment behavior, invoice aging, outstanding balances, customer payment trends, dispute history, and other relevant account characteristics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Invoice Risk Scoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

The risk score helps billing and finance teams identify invoices potentially requiring closer monitoring, and it helps them prioritize collection efforts. A higher risk score indicates a greater likelihood of overdue payments, while a lower score suggests payment is more likely on or before the due date.

By incorporating risk scores into collections workflows, organizations can improve collection efficiency, reduce overdue receivables, and better manage cash flow. For example, organizations can route invoices with higher risk scores to specialized collection plans, assign invoices to collection reps for proactive outreach, or include them in targeted reminder campaigns before the due date. Lower-risk invoices can follow standard collection processes so teams focus their efforts on accounts that require immediate attention.

- **[Get Started with Data 360 for Invoice Risk Score Predictions (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_get_started.htm&release=264.0.0&type=5)**  
    Before you install and configure Invoice Risk Scoring, complete the prerequisites.
- **[Add Data Cloud Salesforce Connector Permissions for Invoice Risk Scoring (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_connector_permissions.htm&release=264.0.0&type=5)**  
    To ingest invoice objects and fields into Data 360, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.
- **[Turn On Legacy AI Model Creation (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_enable_legacy_ai.htm&release=264.0.0&type=5)**  
    Legacy AI Model Creation allows the system to create predictive AI models with the appropriate runtime configuration required for invoice risk scoring.
- **[Turn On Predictive Risk Scoring for Invoices (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_enable.htm&release=264.0.0&type=5)**  
    To view the invoice risk scores and levels, turn on predictive risk score for invoices.
- **[Configure Scoring Framework (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_configure_framework.htm&release=264.0.0&type=5)**  
    Use the prebuilt Scoring Framework configuration template type to install and configure the scoring app. This app creates and trains the Predictive AI model to project invoice risk levels.
- **[Configure the Scoring Framework Template (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_score_template_configure.htm&release=264.0.0&type=5)**  
    After you configure the scoring framework template, set up the predictive AI model by defining the data space, training data, risk score thresholds, and input features.
- **[Schedule Data Transform for Scoring (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_schedule_data_transform.htm&release=264.0.0&type=5)**  
    After successfully installing the Invoice Risk Scoring app, schedule the data transform to compute risk scores on your latest open invoices.
- **[Create a Copy Field Enrichment to Copy Risk Score from Data Model Object (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_copy_field_enrichment.htm&release=264.0.0&type=5)**  
    The Invoice Risk Scoring app computes risk scores in Data 360.
- **[Create Use Case for AI Accelerator (Pilot)](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_risk_scoring_ai_accelerator_use_case.htm&release=264.0.0&type=5)**  
    After configuring the Scoring Framework and creating the Copy Field Enrichment, create and configure a machine learning use case in AI Accelerator. The AI Accelerator use case connects the trained Invoice Risk Score model to your Salesforce org so that risk predictions are accessible on invoice records.