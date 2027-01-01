---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bebdc199b3dce854d77ac6c4fc1ebb9376ac8a0c259ca90b0843b6d4bf48d36
title: Forecast Trends in More Chart Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_visualization_forecasting_chart_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_forecasting_chart_types.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daaf8473ba80c006645c046eaed36addb12066d79d71f9c8bf382395c8e78ca1
description: Apply forecasting to any mark type in Tableau Next visualizations to review trends in your data. Select a forecasting model that best fits your data. Then compare projections for multiple segments of the same metric in a single chart or across related charts within one visualization. For greater control, decide how null values are handled and how much recent data to exclude, and preview changes dynamically to fine-tune results. Previously, you could apply forecasting only to line charts.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Forecast Trends in More Chart Types

Apply forecasting to any mark type in Tableau Next visualizations to review trends in your data. Select a forecasting model that best fits your data. Then compare projections for multiple segments of the same metric in a single chart or across related charts within one visualization. For greater control, decide how null values are handled and how much recent data to exclude, and preview changes dynamically to fine-tune results. Previously, you could apply forecasting only to line charts.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**Why:** For example, review projected sales in a stacked bar chart by product category for upcoming quarters. For comparison, include another stacked bar chart showing historical sales by category to see how each category is expected to change over time.

**How:** On a chart with a Date Value field on Columns, drag the field you want to forecast onto Forecast in the Analytics pane. To set the forecast parameters, click **Forecast**.

![Adding forecasting to a Tableau Next visualization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_viz_forecast_settings.png)

![Forecasting in a Tableau Next stacked bar chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_viz_stackedbarforecast.png)