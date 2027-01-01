---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad233a8dad484f7abee323dde3181fb2467ace6ab507b5e5a12b4ed01bfe8dec
title: Retrain Your Predictive Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_ed_retrain_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_retrain_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7a09783b0dd881c15e00b7f9697c2bb51429381944342c140e7ea42938ef704
description: To retrain a predictive scoring model, update and run the dataflow, refresh the story, and deploy the model.
products:
  - Financial Services
release: "264"
---
# Retrain Your Predictive Model

To retrain a predictive scoring model, update and run the dataflow, refresh the story, and deploy the model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> for Insurance enabled.</td></tr></tbody></table>

1. From CRM Analytics Studio, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/analytics_gear_icon.png) and select **Data Manager**.
2. Select **Dataflows & Recipes**.
3. Under DATAFLOWS, look for the dataflow you want to edit, and click ![dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/analytics_dropdown_icon.png)
4. Select **Edit**.
5. In the dataflow editor, replace the scoring filter node with your training filter node. Use the RenewedFlag==”True” SAQL filter as your training dataset filter node attribute. To learn more about adding filters to a dataset, see [Filter Transformation](https://help.salesforce.com/articleView?id=bi_integrate_filter_transformation.htm&type=5&language=en_US).
6. Run the dataflow.
7. After the dataflow is completed, refresh the Analytics home page and select the Stories subtab.
8. Click the story you want to open.
9. Einstein Discovery asks whether you want to refresh your story with the latest data. Click **Refresh field options from latest version**.
10. After the story is updated, open it.
11. From the Edit Story dropdown menu, select **Deploy Model**.