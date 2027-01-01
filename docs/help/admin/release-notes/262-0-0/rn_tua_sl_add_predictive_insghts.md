---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6a7a7f6b45ed071a849b29273aa10abab321875b80319d3198e4ec2d0286344
title: Add Predictive Insights to Semantic Models (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_sl_add_predictive_insghts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_sl_add_predictive_insghts.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d16446934a098613a99dae14db8ee04f9e80c32b110e2caa76290714e4337806
description: Predictive Insights brings machine learning predictions directly to your semantic models. Reference an AI model, map your fields as inputs, and generate a prediction for each record in place without exporting data, switching tools, or writing code. Optionally, surface the top predictors and recommendations behind each prediction so your users can see what's driving a result and what to do next.
products:
  - Cross Cloud
release: "262"
---
# Add Predictive Insights to Semantic Models (Beta)

Predictive Insights brings machine learning predictions directly to your semantic models. Reference an AI model, map your fields as inputs, and generate a prediction for each record in place without exporting data, switching tools, or writing code. Optionally, surface the top predictors and recommendations behind each prediction so your users can see what's driving a result and what to do next.

**Where:** This change applies to Data Cloud in Enterprise and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**When:** This update is available starting in August 2026.

**Why:** Predictions have typically lived in a separate data science tool, apart from the metrics and dashboards teams use daily. Tableau Semantics previously supported only built-in time-series forecasting. The PREDICT function closes that gap: it reads any predictive model registered in AI models, including bring-your-own models, so a predicted value becomes a standard field you can chart, filter, and reuse. Predictions stay consistent across every app and dashboard that reads from your semantic model.

**How:** Before you add predictive insights, enable this feature in any of these locations:

- **Data Cloud Setup** > **Feature Manager**
- **Data Cloud Setup** > **Tableau Next Features**
- Tableau Next workspace settings

In a semantic model, choose **New** > **Predictive Insights**. Select an AI model, map your fields to its inputs, and save. Tableau Semantics generates a prediction for each record and adds the predicted value as a field under **Predictive Insights**.

To return the drivers and suggested actions behind each prediction, set the number of top predictors and recommendations. When the AI model defines top predictors and recommendations, the field also returns **Insight**, **Insight Type**, and **Impact Score**.

#### See Also

- [_Salesforce Help_: Predictive Insights in Tableau Semantics (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_predictive_insghts_overview.htm&language=en_US)