---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c139bd96b7c381a66163ab062b616d9d406bf56bc3ddc5731f04e746e2e98eb4
title: Version History in Semantic Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_version_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_version_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efe68f606fb7e2fbdb39ce11583ee7349b6d57e50ed0200ecdcbefa6591cf958
description: Each save stores a version of a semantic model. Dashboards, visualizations, agents, and Q&A use the version marked Last Saved.
products:
  - Data 360
release: "264"
---
# Version History in Semantic Models

Each save stores a version of a semantic model. Dashboards, visualizations, agents, and Q&A use the version marked Last Saved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next editions with the Tableau Next standard license. See <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;type=5&amp;language=en_US" target="_blank">supported editions</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Tableau Next Licenses: Tableau Next Creator and Tableau Next Consumer. Users with a Tableau Next Creator license can create versions. Users with a Tableau Next Consumer license can view versions. For more information, see <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&amp;type=5&amp;language=en_US" target="_blank">Tableau Next Permission Sets and Licenses</a>.</td></tr></tbody></table>

## What a Version Stores

A version is a complete copy of the semantic model at the moment you save it. The copy includes fields, relationships, calculations, and the position of data objects on the canvas.

Tableau Semantics creates a version when you save. Unsaved changes stay in your session until that save. One save creates one version, including a save after you accept a set of suggested changes.

Version history appears on the new canvas and becomes available after the first save. That save creates Version 1. If you switch to the classic canvas, switch back to the new canvas to view version history. Open it from the menu next to **Save**. Installing a data kit or package that includes a semantic model also creates a baseline version. Restore that version to return to the model as it arrived in the org.

Each version shows a version number, the date and time, and the person who saved it. Assigning a name, or renaming the version, is optional. Adding a description is optional too. Version numbers increase with each save. When you restore a version, Tableau Semantics adds another version at the end of the list. The version you restored from stays in the history unchanged.

For steps to create a version, see [Manage Version History for Semantic Data Models](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_manage_version_history.htm&release=264.0.0&type=5 "Open version history to review a version, edit its name and description, restore it, create a model from it, or delete it.").

## The Current Version

The version marked **Last Saved** is the latest version created when you select **Save** in the semantic model builder. That save becomes the current version..

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note

**Last Saved** marks the version most recently saved in Semantic Model Builder. A change made outside the builder doesn’t create a version. Semantic DX, the Q&A calibration tool, and Model Context Protocol (MCP) can update the model without a new version. The model you see when you open the builder can differ from the version marked **Last Saved**. Dashboards, visualizations, Agentforce agents, and Q&A use that updated model.

Unsaved changes in the builder stay in your session. When more than one person has the model open, each person's unsaved changes stay private. Select **Save** to update the model that dashboards use.

An older version opens in a view-only state. Review its fields, relationships, and calculations there. Tableau Agent isn't available in this view. To change what dashboards use, restore the version or create a semantic model from it.

## Restore or Create a Model

Restore copies the version you select and makes that copy the current version. Dashboards and visualizations that use the semantic model start using the restored copy. The version you restored from stays in history. After the restore, the copy opens on the canvas. Edit it there, and save again to store those edits as another version. After you restore, review the dashboards and extended models that use the model.

Before you restore, review the visualizations and dashboards that use this semantic model. Restore updates the model immediately, and those assets start using the restored version. Versions saved after the one you restore stay in the history. Restore one of those versions to make it the current version again.

**Create Semantic Model** copies the selected version into a separate semantic model. The model you started from stays the same. The model you create includes the definitions from that version and starts its own version history. Later changes to either model stay separate.

## Delete a Version

Delete an older version when you’ve delete access to the semantic model. Deletion is permanent. The version marked **Last Saved** stays in the history until you save or restore a different version. Deleting the semantic model deletes its version history.

## Version History Across Orgs

Version history stays in the org where the semantic model lives. Production, a personal org, a sandbox, and a companion org each keep a separate history for the same model.

When you reuse a model from production in a personal org, promote a model from a personal org to production, or merge sandbox changes, only the current version moves. The destination org records that incoming state as another version in its own history.

## Composed Semantic Models

A composed semantic model keeps its own version history, separate from the base model. Saving the composed model or the base model creates a version only in that model's history.

A composed model uses the current version of its base model. If you restore the base model, the composed model uses the restored current version. If that version no longer includes fields the extended model uses, Tableau Semantics flags those fields the next time you open the composed model.

- **[Manage Version History for Semantic Models](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_manage_version_history.htm&release=264.0.0&type=5)**  
    Open version history to review a version, edit its name and description, restore it, create a model from it, or delete it.