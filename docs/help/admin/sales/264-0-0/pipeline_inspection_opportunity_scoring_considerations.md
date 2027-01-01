---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5486944f1937b091c4340c9f1550a464ab0b83f558a68178dc43a56f3c205686
title: Considerations for Setting Up Opportunity Score
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_opportunity_scoring_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5fd13e7f8c5a272737e61c25135202855bac7c9f2dd754537da032da00606f9
description: Review important considerations before setting up Opportunity Scoring.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Setting Up Opportunity Score

Review important considerations before setting up Opportunity Scoring.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> editions with Sales Cloud. In <strong>Enterprise</strong> Edition with Sales Cloud, this feature requires the Agentforce or Revenue Intelligence add-on.</td></tr></tbody></table>

## General Considerations

- Enable Data 360 in your org before you turn on this feature.
- You can't use Einstein Opportunity Scoring and Opportunity Score at the same time.
- When you turn on Opportunity Score, the system automatically disables Einstein Opportunity Scoring.
- Users with access to Pipeline Inspection or Pipeline Forecasting can view scores without needing new user permissions.
- If you clone the model and create multiple versions, all scores write back to the same opportunity object. The system simply gets the latest score.
- Turning off Opportunity Score removes the score column from list pages and the score component from opportunity record pages. Scoring-framework assets created for this feature are deleted. Data Cloud assets aren’t deleted, previously calculated scores aren’t deleted, and data streams aren’t removed.

## Data Considerations

- Opportunity data and historical opportunity data are mandatory data sources for the model.
- Train the model only after you have at least 200 closed-won and 200 closed-lost opportunities. Training can start with any volume, but if volume is below the minimum, training fails, the model stays inactive, and related assets are deleted. You’ll need enough data and must restart the setup to try again.
- When a new opportunity has minimal information, the model relies on patterns learned during training to generate a score.

## Credit Usage

- Transforms used for training consume Data 360 credits.
- Generating scores also consumes Data 360 credits, about 3,500 credits per 1 million opportunities.