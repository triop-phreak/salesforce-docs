---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ece744000f982628008a1f995c042926510176493042e53bcfc60135d3709e
title: Predict Future Trends with Time Series Forecasting (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_predictive_model_forecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_forecasting.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b60f53e3c5d947dbc394ce69dd49755053dc49211347949f125490dea6de6cf0
description: Improve demand planning and revenue estimates by identifying trends and seasonality in your data with forecasting in Data 360. This capability is now generally available..
products:
  - Cross Cloud
release: "262"
---
# Predict Future Trends with Time Series Forecasting (Generally Available)

Improve demand planning and revenue estimates by identifying trends and seasonality in your data with forecasting in Data 360. This capability is now generally available..

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This product is generally available in English only and beta in all other Salesforce supported languages.

**When:** This functionality is available starting in May 2026.

**Why:** Use an algorithm to predict future values based on a single historical variable, such as predicting future sales based on past sales data. For example, forecast these scenarios.

- - Predict units sold
    - Optimize inventory
    - Plan staffing for product launches and peak seasons

**How:** From Data 360, go to the Data Transform tab and create a batch data transform. Add your input data with a data model object (DMO), apply the **Forecast** AI function, and configure your data settings. When you run the transformation, Data 360 adds the forecast data to the DMO, which you review in the Data Model tab.