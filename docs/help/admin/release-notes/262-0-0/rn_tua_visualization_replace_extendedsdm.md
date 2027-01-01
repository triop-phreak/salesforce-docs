---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8100bf572c977432608af3497df85b9b3e95fb3db5a8ea07771d0d9636997aed
title: Easily Replace Semantic Models in Visualizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_tua_visualization_replace_extendedsdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_visualization_replace_extendedsdm.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 368044bb2205c0e0a00cf98cc263583bc3db8e8d97bf121bc4fbe0c8ea555a2d
description: When you extend a semantic model with additional calculations, data objects, or modified relationships, update the original semantic model to its extended version in existing visualizations. Tableau Next automatically maps matching fields based on their API name, object name, and data type. Preserve existing visualizations while simultaneously making new fields available for analysis. Unmapped fields remain available in the Data pane so you can add or replace them in the visualization. If Tableau Next doesn't map a field automatically, drag the corresponding field from the extended semantic model to replace it.
products:
  - Cross Cloud
release: "262"
---
# Easily Replace Semantic Models in Visualizations

When you extend a semantic model with additional calculations, data objects, or modified relationships, update the original semantic model to its extended version in existing visualizations. Tableau Next automatically maps matching fields based on their API name, object name, and data type. Preserve existing visualizations while simultaneously making new fields available for analysis. Unmapped fields remain available in the Data pane so you can add or replace them in the visualization. If Tableau Next doesn't map a field automatically, drag the corresponding field from the extended semantic model to replace it.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** From the semantic model's context menu in a visualization, click **Replace Semantic Model**. Select the extended semantic model and click **Replace**.

![Replace Semantic model button in a visualization’s model’s context menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/tua_replace_sdm_button.png)

![Replace a semantic model with its extension in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/analytics/tua_replace_sdm_options.png)