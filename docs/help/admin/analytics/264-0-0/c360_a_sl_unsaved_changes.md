---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8291209bea822cbd99f64eb08067c5f2016d8f9f138aa3e8dda3950938bafbe7
title: Unsaved Changes in Semantic Model Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_unsaved_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_unsaved_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f037db787edfc067f0534d12f5ec6f960ec59f2f023d3027ed60c814fcc6566
description: Semantic Model Builder keeps your edits as unsaved changes until you save them. Dashboards, visualizations, and agents keep using the last saved version. Clone the model you're currently editing as a new semantic model, with or without your unsaved changes.
products:
  - Data 360
release: "264"
---
# Unsaved Changes in Semantic Model Builder

Semantic Model Builder keeps your edits as unsaved changes until you save them. Dashboards, visualizations, and agents keep using the last saved version. Clone the model you're currently editing as a new semantic model, with or without your unsaved changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next editions. See <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;type=5&amp;language=en_US" target="_blank">supported editions</a>.</td></tr></tbody></table>

When you edit a semantic model in Semantic Model Builder, your changes are held as unsaved changes. Only you can see them. Dashboards, visualizations, agents, and other systems that use the semantic model continue using the last saved version until you save. Use unsaved changes to experiment, fix a relationship, or build a metric without changing a live dashboard during the edit.

Unsaved changes last for the browser session. Refreshing the page, closing the tab, or a crash discards them if you haven’t saved.

## Save Your Changes

To apply your unsaved changes, select **Save** in the Semantic Model Builder toolbar.

While the model has unsaved changes, Semantic Model Builder enables the **Save** option. After you save, a confirmation message appears, and Semantic Model Builder disables **Save** until you make another change.

Saving changes to a live model updates your production org, which affects every dashboard, visualization, and agent backed by the model.

## Review or Discard Unsaved Changes

Click **Unsaved Changes** to open the **Review Changes** panel. The panel lists each unsaved change, including changes from an agent.

![Review and discard changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_save_review_discard_changes.png)

Click **Discard All** to remove every unsaved change from the model you're editing. The saved model stays unchanged, and dashboards, visualizations, and agents keep using the last saved version.

## Extend a Model

You can extend the model you're currently editing to create a new semantic model based on it. In the dropdown menu next to **Save**, select **Extend**.

![Extend a model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_save_extend_model.png)

If the model has unsaved changes, select one of these options.

- **Save and Extend** saves the unsaved changes, and then extends the model.
- **Discard and Extend** discards the unsaved changes, and then extends the last saved version.

## Clone a Model

You can clone the model you're currently editing to try another approach without changing the original model. In the dropdown menu next to **Save**, select **Clone**.

You can clone the model you're currently editing as a new semantic model, with or without your unsaved changes. The original model stays unchanged. In the dropdown menu next to **Save**, select **Clone**.

If the model has unsaved changes, select one of these options.

- **Clone** copies the model and includes your unsaved changes.
- **Clone without Changes** copies the last saved version and leaves the unsaved changes out.

## Changes from AI, Agents, and Other Sources

AI and agent suggestions land in your unsaved changes, the same way your own edits do, and update the live model only after you save. For example, a calculated field added through Viz Builder's inline modeling stays in unsaved changes until you save the visualization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Some actions save immediately: API calls, Model Context Protocol (MCP) actions, and edits from Q&A Calibration or the Metric Store.

## Concurrent Edits and Save Conflicts

Multiple people can edit the same model simultaneously. Each person's unsaved changes stay private until a person saves the model. If someone else saves the model while you're still editing, your unsaved changes stay private. When you save, your changes replace the saved model. Semantic Model Builder doesn't merge the two sets of changes.