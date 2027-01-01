---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5ab8a56a210d611f687283f5658ab48b90d93461b9195f946b46f47f0508387
title: Marketing Mix Modeling with Meridian in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_meridian.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4be7c8fb7a786eb178831243a5b3256d771d6ddbe9c3bebf4432d3ba610f8cdf
description: Meridian is a marketing mix model in Marketing Intelligence that measures how marketing affects revenue or conversions beyond baseline demand. Meridian combines marketing activity data with Data Cloud outcomes, trains a model in Einstein Studio, and shows channel insights and budget recommendations in the Planning Center.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Marketing Mix Modeling with Meridian in Marketing Intelligence

Meridian is a marketing mix model in Marketing Intelligence that measures how marketing affects revenue or conversions beyond baseline demand. Meridian combines marketing activity data with Data Cloud outcomes, trains a model in Einstein Studio, and shows channel insights and budget recommendations in the Planning Center.

Use Meridian to see which channels drive results and how to allocate a budget.

Meridian helps you answer these questions:

- How much revenue did marketing generate beyond baseline demand?
- Which paid and owned channels contributed the most?
- Which channels are saturated?
- How should a fixed quarterly or yearly budget be allocated?
- What budget do you need to reach a target return on investment (ROI)?
- How quickly does the effect of advertising decay?

## How Meridian Works

Meridian uses activity data already in Marketing Intelligence, such as impressions or clicks from your paid media sources which also include spend. Owned sources include Email, SMS, and WhatsApp. Add revenue or conversion data from Data Cloud, and you can add external factors such as promotions, seasonality, weather, competitor activity, and market events. When you deploy the model, Marketing Intelligence compiles the selected data, sends it to Einstein Studio, and trains the model there.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note

Only Marketing Cloud Next supports owned media sources.

When you deploy a configured meridian model, Marketing Intelligence:

- Retrieves the selected activity, spend, and outcome data
- Aligns and aggregates the data by week
- Prepares a model-ready dataset in Data Cloud
- Sends the dataset and the configuration to Einstein Studio for training
- Receives the trained model from Einstein Studio and makes the model available in Marketing Intelligence
- Surfaces built-in dashboards, channel insights, and a suggested budget allocation plan so you can create a plan from the model’s ingested and analyzed data

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note

The Meridian model can take up to 2 hours to train.

 
| Input | Description |
| --- | --- |
| Marketing sources | Paid and owned channels. Paid channels include an activity measurement and spend. |
| Business outcome | Revenue or conversion data from a Data Cloud Data Model Object (DMO). |
| External factors | Variables that affect demand independently of marketing, such as promotions or weather. Optionally, include Multi-Touch Attribution insights from a selected attribution model as priors to help address Meridian blind spots during training. |
| Date range | The history that training includes. At least 52 weeks is required. More history raises Data Health. |

## Data Health

Data Health is the configuration score inMarketing Intelligence and the score is calculated from these factors:

- Historical depth
- Data diversity
- Distinctiveness of channel activity

Data Health is separate from Model Accuracy, which Meridian calculates after model training. Having more than 52 weeks of historical data doesn't guarantee a high Data Health score. The score also depends on data diversity and the distinctiveness of channel activity.

This table shows the label for each Data Health score range.

 
| Score | Label |
| --- | --- |
| 85 or higher | Very High |
| 70–84 | High |
| 50–69 | Moderate |
| 30–49 | Low |
| Below 30 | Not Ready |

## Model Results

After training, use the model results to see how marketing contributes beyond baseline demand and how to allocate a budget. [Review the model results](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_results.htm&release=264.0.0&type=5 "Review Meridian model results to understand how marketing contributes beyond baseline demand. Compare channel contribution, ROI, response curves, saturation, and adstock decay to inform your budget decisions.") to compare channel contribution, ROI, response curves, and saturation. [Create a budget allocation plan](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_budget_plan.htm&release=264.0.0&type=5 "A budget allocation plan recommends how to distribute marketing spend across channels using your trained Meridian model. Before you change your spending, use the plan to maximize return on investment (ROI) for a fixed yearly budget or to find the yearly budget that reaches a target ROI or target marginal ROI.") to distribute spend across channels for the goal you select.

Treat the results as decision support. Review the diagnostics and apply your own market constraints before you change a plan.

## Model Versions

Einstein Studio hosts and trains each model. After a model is trained, it remains available for dashboards and as templates.

You can't retrain an existing model with different configuration or data. To change the setup, select **Use as Template** and create a new model.

The budget plan uses one model at a time. To switch models, select **Budget Plan**, and then click **Change Model**.

## Watch a Demo

[Meridian Modeling in Marketing Intelligence](https://salesforce.vidyard.com/watch/exJukZCGLedsmvkigd7nBD)

- **[Configure and Train a Meridian Model](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_configure.htm&release=264.0.0&type=5)**  
    Create a meridian model to measure channel performance and generate budget optimization recommendations from your Marketing Intelligence data.
- **[Review Meridian Model Results](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_results.htm&release=264.0.0&type=5)**  
    Review Meridian model results to understand how marketing contributes beyond baseline demand. Compare channel contribution, ROI, response curves, saturation, and adstock decay to inform your budget decisions.
- **[Create a Budget Allocation Plan](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_meridian_budget_plan.htm&release=264.0.0&type=5)**  
    A budget allocation plan recommends how to distribute marketing spend across channels using your trained Meridian model. Before you change your spending, use the plan to maximize return on investment (ROI) for a fixed yearly budget or to find the yearly budget that reaches a target ROI or target marginal ROI.