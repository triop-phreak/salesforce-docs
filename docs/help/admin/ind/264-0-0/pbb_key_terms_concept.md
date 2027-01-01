---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 860d12b5048e94446da493493331bf36a3b56ffb5d4e6495b97ad80e215c33bf
title: Program Based Business Terminology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_key_terms_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_key_terms_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34b230ab5f814eac41a2bf1d856f63c4126a29da1e37a78a5cde52c770afdf22
description: Here’s a comprehensive list of key terms and concepts for Program Based Business.
products:
  - Manufacturing
release: "264"
---
# Program Based Business Terminology

Here’s a comprehensive list of key terms and concepts for Program Based Business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Forecast Dimensions

Dimensions define the structure of forecasts. ​For example, you can categorize forecasts by business unit, product, and production location. You can relate up to 6 dimensions to a forecast set. For a list of predefined dimensions included with the out-of-box forecast fact objects, see [Forecast Fact Objects with Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&release=264.0.0&type=5 "These predefined forecast fact objects are available with Program Based Business.").

Forecast Fact Objects

Forecast fact objects store the actual forecast data, such as the forecasted revenue, the product quantity, and the total cost records. Program Based Business comes with these out-of-the-box forecast fact objects:

- [Manufacturing Program Forecast Fact](https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&release=264.0.0&type=5)
- [Manufacturing Program Variant Forecast Fact](https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&release=264.0.0&type=5)
- [Manufacturing Program Component Forecast Fact](https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&release=264.0.0&type=5)

Forecast Sets

Forecast Sets are the primary building blocks required to generate holistic forecasts. Forecast sets contain the necessary dimensions, measures, and other configuration information to generate manufacturing program, manufacturing program variant, or manufacturing program component forecasts. For example, if a component supplier wants to forecast the demand for components of different customers, the supplier can create a separate forecast set for each customer. Each set can be configured based on the unique component requirements of the customer.

Manufacturing Program

A manufacturing program is a set of related measures that provides a long-term view of various business opportunities for the products manufactured by manufacturing suppliers. For example, as a supplier of tires to Tesla, Continental Tires can create a program for their upcoming concept vehicle, that’s valid from January 1, 2022 to December 1, 2024. A manufacturing program includes the manufacturing program, manufacturing program variant, and manufacturing program component forecasts.

Measures

Measures provide a complete view of the forecasts for your business, in terms of both quantity and revenue. For example, measures can be gross margins, forecast revenue, and forecasted quantity. You define measures in the context of forecast fact objects. For a list of the predefined measures included with the out-of-box forecast fact objects, see [Forecast Fact Objects with Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&release=264.0.0&type=5 "These predefined forecast fact objects are available with Program Based Business.").

Period Groups

Period groups contain details of periods of time for which forecasts are generated. Generate forecasts for past or future periods by specifying the start period. Forecast periods can be of month, quarter, or year type. You can also define the number of forecast periods to show.

Program Templates

Define the structure of your manufacturing program by creating a Program Template. Your program managers can then easily set up customer-specific programs using these templates. For example, a supplier can create separate templates for customers from different industries, such as hospitality, aerospace, and construction.

#### See Also

- [Forecast Fact Objects with Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&release=264.0.0&type=5 "These predefined forecast fact objects are available with Program Based Business.")
- [Create a Period Group for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_period_groups_task.htm&release=264.0.0&type=5 "Before you create forecast sets for Program Based Business, create period groups for your forecasts. Period groups contain details of periods for which forecasts are generated. You can generate forecasts for past or future periods by specifying the start period. Forecast periods can be of month, quarter, or year type. You can also define the number of forecast periods that must be displayed at any given time.")
- [Create a Dimension for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_dimension_task.htm&release=264.0.0&type=5 "Create forecast data for your components across multiple dimensions such as product location, production model, product variant, and product variant component.")