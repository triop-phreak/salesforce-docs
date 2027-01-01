---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee21ceb6d008fa50366122e063c6ab00d99c0918c2502d126ce5b2cd8e97a590
title: Scoring Framework Predictions on Actionable Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_scoring_framework_predictions_on_actionable_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_scoring_framework_predictions_on_actionable_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aad58f06d19b4111e1de21089f7a17f10eb6609b6736799c489937240e093d46
description: Create an actionable list of the customers to prioritize and show the relevant predictions that Scoring Framework generates on the list so that you can focus on the right customers.
products:
  - Financial Services
release: "264"
---
# Scoring Framework Predictions on Actionable Lists

Create an actionable list of the customers to prioritize and show the relevant predictions that Scoring Framework generates on the list so that you can focus on the right customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Lightning Experience where <span>Financial Services Cloud</span>, CRM Analytics for <span>Financial Services Cloud</span>, AI Accelerator, Scoring Framework, and Actionable Segmentation are enabled</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Salesforce org must have the Industry Sales Excellence Add On with the Actionable Segmentation permission set, the <span>Financial Services Cloud</span> Growth license, and the Revenue Intelligence for Financial Services license.</td></tr></tbody></table>

When setting up the CRM Analytics template configuration for your use case in Scoring Framework, select an object and field to store the prediction score. Create an actionable list definition with the Data Processing Engine definition containing a data source node for the object and field that store the prediction score.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example

A financial institution uses Scoring Framework to predict the likelihood of customers churning. The financial institution’s Salesforce admin creates a CRM Analytics template configuration in Scoring Framework to get these predictions and store them in a custom field, Churn Score, on the Account object.

The admin then creates an actionable list definition to generate an actionable list for high-priority customers who are likely to churn. When setting up the related Data Processing Engine definition, the Salesforce admin makes sure that there’s a data source node for the Account object and the Churn Score field. Now, the financial institution tries to decrease customer attrition by taking steps based on the customer’s likelihood of churning.

#### See Also

- [Set Up Actionable List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_setup.htm&type=5&language=en_US)