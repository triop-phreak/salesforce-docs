---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5b30c32e3f66eca89a7d4369b2dd20b70b724910454abc1b453ff8bab72e632
title: Considerations for Program Forecasts to Opportunities Topic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_forecast_to_opportunity_topic_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_forecast_to_opportunity_topic_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1415fb1d37b45fbc59188debf1cfc9b43670fa0372c23dd86033182a4d0f61d2
description: Keep the following considerations in mind while setting up and using the Program Forecasts to Opportunities topic.
products:
  - Manufacturing
release: "264"
---
# Considerations for Program Forecasts to Opportunities Topic

Keep the following considerations in mind while setting up and using the Program Forecasts to Opportunities topic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

## Opportunity Field Mapping

When a program forecast is converted into an opportunity, key fields from the forecast fact records such as forecasted quantity and forecasted revenue are mapped to the opportunity line item and opportunity line item schedule. This mapping is determined by the context definition configured for your program.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example If a forecast record includes 100 units of Product A with $10,000 revenue for January, the conversion process creates an opportunity with product A as an opportunity line item. The forecasted quantity and revenue are then captured in the opportunity product schedule, and a corresponding revenue fact record is created for tracking.

## Grouping Strategy

When you use the agent to convert forecast records to an opportunity, the agent prompts the user to select a grouping strategy. Grouping strategy determines how forecast records are grouped into opportunity line items during the conversion process.

- Select Group by All Dimensions to group forecasts by all available dimensions, resulting in more granular line items.
- Select Group by Most Granular Dimension to group forecasts using only the most specific dimension, resulting in fewer, broader line items.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example If the forecast records include dimensions such as location (US), OEM product (BMW), variant (XBlueSeries or XBlackSeries), and product component (Tyre or Brake), selecting Group by Most Granular Dimension will create 2 opportunity products (Tyre and Brake). Selecting Group by All Dimensions will create 3 opportunity products (Tyre, Brake, and a second Tyre from a different variant).