---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86c72dce4ccac4436d09a750929d1b569d762598173cf7fcadba58e64433becb
title: Manage Opportunity Stage to Forecast Category Mappings for Pipeline Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/faq_forecasts_category_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 796c98649ca45550406eadd16339c2f5a52959d6565e9966f50f17603ae4161e
description: Forecasts rely on how picklist values map between the Stage field and the Forecast Category field on opportunities. For example, if you map the Negotiation/Review stage to the Best Case forecast category, the amounts of your opportunities in Negotiation/Review are included in your Best Case forecast amount. If the stage of an opportunity changes, the probability and forecast category also change.
products:
  - Sales Cloud
release: "264"
---
# Manage Opportunity Stage to Forecast Category Mappings for Pipeline Forecasts

Forecasts rely on how picklist values map between the Stage field and the Forecast Category field on opportunities. For example, if you map the Negotiation/Review stage to the Best Case forecast category, the amounts of your opportunities in Negotiation/Review are included in your Best Case forecast amount. If the stage of an opportunity changes, the probability and forecast category also change.

Here’s an example mapping.

  
| Stage | Probability | Forecast Category |
| --- | --- | --- |
| Prospecting | 10% | Pipeline |
| Qualification | 10% | Pipeline |
| Needs Analysis | 20% | Pipeline |
| Value Proposition | 50% | Pipeline |
| Id Decision Makers | 60% | Pipeline |
| Perception Analysis | 70% | Best Case |
| Proposal/Price Quote | 75% | Best Case |
| Negotiation/Review | 90% | Commit |
| Closed Won | 100% | Closed |
| Closed Lost | 0% | Omitted (not included in forecasts) |

Update the mappings in the Stage field on the Opportunity object.

1. From Object Manager, open the Opportunity object and select Fields & Relationships.
2. Click **Stage**. Each row in Opportunity Stages Picklist Values shows a stage and the forecast category that it’s mapped to.
3. Click **Edit** to change a mapping.
4. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Users can edit the Forecast Category field on opportunities that they own, overriding the default stage-to-category mapping. In Salesforce Classic, the stage determines the available forecast categories. In Lightning Experience, all forecast categories are available for all stages.