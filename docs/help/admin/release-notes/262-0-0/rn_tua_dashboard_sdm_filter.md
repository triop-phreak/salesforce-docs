---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0f85b008b978330e08b45fa98ceb73b610b1c7c488f0d10f018527c641431fe
title: Simplify Cross-Functional Analysis by Using Multi-Model Filtering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_dashboard_sdm_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_dashboard_sdm_filter.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5408ea80489a36a6f8070420607e228adbb4977d3e40d6af781e7e835f556c9
description: You can now analyze disparate semantic data models (SDM) simultaneously through a single dashboard interaction. A selection in one filter widget can now filter metrics and visualizations powered by entirely separate semantic data models. For example, filter different date fields across different objects with a single filter widget. This update eliminates duplicate filters and simplifies the dashboard experience for your users.
products:
  - Cross Cloud
release: "262"
---
# Simplify Cross-Functional Analysis by Using Multi-Model Filtering

You can now analyze disparate semantic data models (SDM) simultaneously through a single dashboard interaction. A selection in one filter widget can now filter metrics and visualizations powered by entirely separate semantic data models. For example, filter different date fields across different objects with a single filter widget. This update eliminates duplicate filters and simplifies the dashboard experience for your users.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** In the dashboard editor, select a filter widget and open the Actions panel. To bind the widget to fields in other semantic data models, click **Update Filter**. For each model you want to include, select the target field that corresponds to your filter. After they’re mapped, the filter widget updates all connected visualizations, including widgets built on different semantic data models.

![Setting up a filter for separate semantic data models.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/rn_tua_dashboard_sdm_filter.png)

#### See Also

- [_Salesforce Help_: Simplify Cross-Functional Analysis by Using Multi-Model Filtering](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_sdm_filter.htm&language=en_US)