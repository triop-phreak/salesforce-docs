---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d695fd52ebf2ab1a222f0f1c784a60a7cf84a6d6b2210d79a6ca09cfa90879
title: Topic Classification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_model_classify.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_classify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cd3151ff1fc39b59f292ffa5082a4346171f93ed59ec995329c713ab740eba5
description: Use topic classification in Data 360 to organize unstructured text such as reviews, case comments, or survey responses, into meaningful categories. To evaluate records for classification, the model applies a trained language model to a selected field. For each record, the model assigns a topic label and a confidence score. Data 360 adds these outputs to your dataset. Apply topic classification in reporting and queries.
products:
  - Data 360
release: "264"
---
# Topic Classification

Use topic classification in Data 360 to organize unstructured text such as reviews, case comments, or survey responses, into meaningful categories. To evaluate records for classification, the model applies a trained language model to a selected field. For each record, the model assigns a topic label and a confidence score. Data 360 adds these outputs to your dataset. Apply topic classification in reporting and queries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

All topic classification models and algorithms use the new runtime.

Review these topic classification goals.

- Classify text into categories—for example, billing, product issues, or feature requests.
- Standardize how text data is organized across datasets.
- Identify trends and patterns by topic.
- Segment data based on topics for targeted engagement.
- Enrich datasets with topic labels and confidence scores.

## Use Cases

Forecasting supports various use cases.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">TYPE</td><td class="slds-cell-wrap" style="vertical-align:top;">USE CASE</td><td class="slds-cell-wrap" style="vertical-align:top;">WHAT DOES IT SOLVE</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Marketing</td><td class="slds-cell-wrap" style="vertical-align:top;">Segment Audiences</td><td class="slds-cell-wrap" style="vertical-align:top;">To create more targeted campaigns, group customers by interests or topics.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Analyze Campaigns</td><td class="slds-cell-wrap" style="vertical-align:top;">To understand what messaging resonates, classify responses and engagement by topic.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Strategize Content</td><td class="slds-cell-wrap" style="vertical-align:top;">Identify themes across emails, web, and social channels.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Service</td><td class="slds-cell-wrap" style="vertical-align:top;">Track Issues</td><td class="slds-cell-wrap" style="vertical-align:top;">To speed up resolution, automatically categorize support cases, such as billing or technical issues.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Route Cases</td><td class="slds-cell-wrap" style="vertical-align:top;">To speed up resolution, automatically categorize support cases, such as billing or technical issues.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Manage Escalations</td><td class="slds-cell-wrap" style="vertical-align:top;">To handle cases faster, flag sensitive or high-priority topics, such as complaints or disruptions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sales</td><td class="slds-cell-wrap" style="vertical-align:top;">Analyze Deal Insights</td><td class="slds-cell-wrap" style="vertical-align:top;">To identify key topics, such as pricing, objections, or competitors, analyze emails, and call transcripts.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Route Leads</td><td class="slds-cell-wrap" style="vertical-align:top;">To assign leads to the right team, classify inbound inquiries by product, industry, or use case.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Upsell and Cross-Sell</td><td class="slds-cell-wrap" style="vertical-align:top;">Surface high-intent topics, such as demo requests or pricing discussions.</td></tr></tbody></table>

## Considerations

Before you apply a topic classification model, review these considerations.

- Overlapping or ambiguous categories reduce accuracy.
- Very short or unclear text is harder to classify.
- Model performance depends on the quality and relevance of input data.
- The model is multilingual and supports text in multiple languages.

## Limitations

Before you use topic classification, review these limitations.

- Define clear and distinct topic categories for better accuracy.
- Use text data that reflects actual customer language.
- Review and refine categories periodically as business needs evolve.
- Combine topic classification with sentiment analysis for richer insights.
- Chunk the long text before you pass it through the model. Topic classification works best on short, intent-rich text up to 512 tokens