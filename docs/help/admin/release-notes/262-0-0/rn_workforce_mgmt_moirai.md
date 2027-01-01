---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6524f63c1de12f8bf204173b860d9087981ad4aebb1c4f3d1d3749ac09708a8e
title: Predict Demand with AI-Powered Moirai (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_workforce_mgmt_moirai.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_moirai.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7337b1f09197d09079dcb0755b5252c15d049eb3e609ca0e2b9c27b94e3077f
description: Use Moirai, Salesforce's time-series AI foundation model, to analyze historical workload patterns and generate demand forecasts. Moirai evaluates complex patterns across your contact center data to produce more accurate forecasts than traditional statistical models, so you can plan staffing with greater confidence.
products:
  - Cross Cloud
release: "262"
---
# Predict Demand with AI-Powered Moirai (Beta)

Use Moirai, Salesforce's time-series AI foundation model, to analyze historical workload patterns and generate demand forecasts. Moirai evaluates complex patterns across your contact center data to produce more accurate forecasts than traditional statistical models, so you can plan staffing with greater confidence.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. Workforce Management is available for an additional cost as an add-on license. Moirai forecasting requires Data Cloud, and running a forecast consumes additional Data Cloud credits.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note

_Moirai is a pilot or beta service that is subject to the Beta Services Terms at_ [_Agreements - Salesforce.com_](https://www.salesforce.com/company/legal/agreements/) _or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the_ [_Product Terms Directory_](https://ptd.salesforce.com/)_. Use of this pilot or beta service is at the Customer's sole discretion._

**Who:** Users with the Workforce Engagement Analyst and Workforce Engagement Planner permission sets can view and create workloads and forecasts.

**How:** From the App Launcher, find and select Intelligent Forecasts, and then click **New**. Select a workload, define the historical data range and forecast duration, and select **Moirai (Beta)** as the forecasting model.

#### See Also

- [_Salesforce Blog:_ Moirai — A Time Series Foundation Model for Universal Forecasting](https://www.salesforce.com/blog/moirai/)