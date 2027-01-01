---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 158fb27158684cdb3825365a778e5bf5fd36149662198e226737800d0cd1e98a
title: Sentiment Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_model_sentiment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_sentiment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fb8ec0c477a15879eaca8fad351054b964e95aea40173204b6fb410ac538f89
description: Use sentiment analysis in Data 360 to evaluate unstructured text and learn how customers feel about your brand, product, or service. For each record, such as a customer review or survey response, the model assigns a positive, negative, or neutral label and a confidence score. To filter audiences, build dashboards, and trigger automations, apply the model outputs.
products:
  - Data 360
release: "264"
---
# Sentiment Analysis

Use sentiment analysis in Data 360 to evaluate unstructured text and learn how customers feel about your brand, product, or service. For each record, such as a customer review or survey response, the model assigns a positive, negative, or neutral label and a confidence score. To filter audiences, build dashboards, and trigger automations, apply the model outputs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

All sentiment analysis models and algorithms use the new runtime.

## Use Cases

Forecasting supports various use cases.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">TYPE</td><td class="slds-cell-wrap" style="vertical-align:top;">USE CASE</td><td class="slds-cell-wrap" style="vertical-align:top;">WHAT DOES IT SOLVE</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Marketing</td><td class="slds-cell-wrap" style="vertical-align:top;">Refine Campaigns</td><td class="slds-cell-wrap" style="vertical-align:top;">To improve messaging, analyze sentiment in campaign responses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Segment Audiences</td><td class="slds-cell-wrap" style="vertical-align:top;">Target promoters, neutrals, and detractors differently.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Track Brand Perception</td><td class="slds-cell-wrap" style="vertical-align:top;">Monitor how campaigns impact sentiment over time.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Service</td><td class="slds-cell-wrap" style="vertical-align:top;">Prioritize Cases</td><td class="slds-cell-wrap" style="vertical-align:top;">Identify and escalate negative sentiment quickly.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Improve Support Quality</td><td class="slds-cell-wrap" style="vertical-align:top;">Analyze sentiment in interactions to coach reps.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Reduce Churn</td><td class="slds-cell-wrap" style="vertical-align:top;">Detect unhappy customers early and trigger recovery actions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Sales</td><td class="slds-cell-wrap" style="vertical-align:top;">Deal Health Scoring</td><td class="slds-cell-wrap" style="vertical-align:top;">To gauge deal momentum, analyze sentiment in emails, call transcripts, and meeting notes.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Pipeline Prioritization</td><td class="slds-cell-wrap" style="vertical-align:top;">Focus on opportunities with sentiment that improves or remains consistently positive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td><td class="slds-cell-wrap" style="vertical-align:top;">Upsell and Cross-Sell</td><td class="slds-cell-wrap" style="vertical-align:top;">Identify satisfied customers with positive sentiment as strong expansion candidates.</td></tr></tbody></table>

## Considerations

Before you apply a sentiment analysis model, review these considerations.

- Use clean, relevant text data, such as customer reviews or case comments.
- Combine sentiment with other data, such as behavior or demographics, for better insights.
- Analyze trends over time rather than individual results.

## Limitations

Before you use sentiment analysis, review these limitations.

- Short, vague, or highly technical text is difficult to interpret.
- Sarcasm and nuanced language affect accuracy.
- Results depend on the quality and context of the input data.