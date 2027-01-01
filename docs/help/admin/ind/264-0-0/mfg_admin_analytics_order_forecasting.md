---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 822ccf7c4d965ab57f41f906c06ac710a481150f1cf2cbc4b4ed2a6cddde2351
title: Deploy Statistical Order Forecasting Predictions for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_analytics_order_forecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_order_forecasting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a83f88cd61a83fb987bac139f5b990ff4728adad34c1eccc6920a0da86cb550
description: Use statistical order forecasting predictions for advanced account forecast sets. These predictions are generated using the Multiplicative model of time series forecasting. The statistically predicted forecast data includes order quantity values and order revenue values with a confidence level of 95%. With the out-of-the-box (OOTB) template, you can define dimensions and period groups that require forecast data.
products:
  - Manufacturing
release: "264"
---
# Deploy Statistical Order Forecasting Predictions for Manufacturing

Use statistical order forecasting predictions for advanced account forecast sets. These predictions are generated using the Multiplicative model of time series forecasting. The statistically predicted forecast data includes order quantity values and order revenue values with a confidence level of 95%. With the out-of-the-box (OOTB) template, you can define dimensions and period groups that require forecast data.

- **[Enable CRM Analytics and Assign Permission Sets](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_order_forecasting_prerequisites.htm&release=264.0.0&type=5)**  
    Enable CRM Analytics, assign permission sets to admins and users, and set field-level security for all the required fields.
- **[Create the Order Forecasting for Manufacturing App](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_order_forecasting_create_app_from_template.htm&release=264.0.0&type=5)**  
    Generate statistical order forecasting for advanced account forecast sets using a custom app. With the Order Forecasting for Manufacturing template, you can create a custom app to deploy a preconfigured recipe that generates statistical order forecasts. The preconfigured recipe uses a Time Series Forecasting Transformation node with the Multiplicative model to generate these forecasts.
- **[Out-of-the-Box Recipe](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_order_forecasting_recipes.htm&release=264.0.0&type=5)**  
    Salesforce provides a customizable, out-of-the-box Order Forecasting for Manufacturing recipe that generates statistical order forecasts for advanced account forecast sets. The forecasting is based on accounts, orders, products, product categories, periods, and advanced account forecast set partners.
- **[Add the Order Forecasting Dashboard to the Home Page](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_order_forecasting_add_dashboards.htm&release=264.0.0&type=5)**  
    Show interactive visualizations of statistical order forecasting data for advanced account forecast sets by adding the Statistical Order Forecasting dashboard to the Manufacturing Home page.