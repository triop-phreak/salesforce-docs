---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4b2a34da21e638ab0c9620bdadd29a5bde93b6157e9ad026cfbbfbc14b4fc06
title: Forecast Your Business in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_forecast_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_forecast_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c905929696484e540c4a16491f9f0a6e5dfeb71d7172d93a4675566f8d7608a8
description: Plan for demand more efficiently and align your production and sales teams around your evolving customer trends. Forecasts can show you planned and actuals for your business in one place, forecasted out for a specific period of time, grouped by product, location, or other dimensions.
products:
  - Manufacturing
release: "264"
---
# Forecast Your Business in Manufacturing Cloud

Plan for demand more efficiently and align your production and sales teams around your evolving customer trends. Forecasts can show you planned and actuals for your business in one place, forecasted out for a specific period of time, grouped by product, location, or other dimensions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note

There are two versions of forecasting, Account Forecasting and Advanced Account Forecasting. We recommend that new implementations use Advanced Account Forecasting and that existing implementations [plan a migration](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_migrate_af.htm&release=264.0.0&type=5 "You can use Advanced Account Forecasting to generate forecasts based on opportunities, orders, sales agreements, historical orders, and any other custom measures considering all aspects of business from Salesforce and beyond. If you’re an existing customer using Account Forecasting, follow these steps to migrate to Advanced Account Forecasting."). Don’t enable both forecasting features.

- **[Account Forecasting and Advanced Account Forecasting Comparison](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_comparison_pictoral_concept.htm&release=264.0.0&type=5)**  
    Compare Account Forecasting and Advanced Account Forecasting to make an informed decision about the feature you want to use for account forecast calculations in your org. We recommend that you enable only one of these features in your org based on your decision.
- **[Create Holistic, Multi-Enterprise Forecasts with Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_parent_concept.htm&release=264.0.0&type=5)**  
    Generate comprehensive, multi-horizon forecasts for sales, operations, inventory, service, and other aspects of your business. Tailor your forecasting configurations to your objectives to generate accurate, relevant forecasts. Generate forecasts based on the data sources of your choice, such as opportunities, orders, and sales agreements, and define sophisticated calculation logic. Help different teams collaborate on forecasts and fine-tune forecasts.
- **[Create Account Forecasts to Enhance Your Planning](https://help.salesforce.com/s/articleView?id=ind.af_admin_parent_concept.htm&release=264.0.0&type=5)**  
    Use Account Forecasting to generate forecasts based on orders, opportunities, and sales agreements. Create formulas to calculate your forecasts as per the requirements of your company. Define a recurring adjustment period in alignment with your company’s planning period to allow for collaborative edits during that period. After the period is over, the forecasts are locked. Use the locked forecast values to plan inventory and operations for the upcoming schedules. Get insights into comparative sale of products across accounts to prepare for new possibilities of expanding your market.
- **[Migrate from Account Forecasting to Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_migrate_af.htm&release=264.0.0&type=5)**  
    You can use Advanced Account Forecasting to generate forecasts based on opportunities, orders, sales agreements, historical orders, and any other custom measures considering all aspects of business from Salesforce and beyond. If you’re an existing customer using Account Forecasting, follow these steps to migrate to Advanced Account Forecasting.

#### See Also

- [Service Revenue and Spare Parts Demand Forecasts with Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.mfg_for_service_aaf.htm&release=264.0.0&type=5 "Use the Advanced Account Forecasting feature to shape accurate forecasts for service revenue and spare parts demand. To process forecasts, create custom forecast fact objects. Also, create data processing engine templates and jobs. You can then use these data processing engines in custom flows to generate accurate forecasts.")
- [_Manufacturing Cloud Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/mfg_api_overview.htm)