---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58ce183d2ee4d7576f1336d65c9c1abc931b6baac2816e8539e0fecad9b15610
title: Reuse Production Org Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_workspace_personal_org_reuse.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_personal_org_reuse.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d6bfcc7fe83e7ce34df2b848a761c5586c33170381de7dfbc892794f11027f9
description: Your exploratory org provides the flexibility to integrate and experiment with data sources, visualizations, and semantic models to create comprehensive views for analysis. You can also reuse dashboards that include assets from multiple data spaces.
products:
  - Tableau Next
release: "264"
---
# Reuse Production Org Assets

Your exploratory org provides the flexibility to integrate and experiment with data sources, visualizations, and semantic models to create comprehensive views for analysis. You can also reuse dashboards that include assets from multiple data spaces.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Asset Availability and Visibility Rules

 
| Asset Type | Rule |
| --- | --- |
| Data Model Objects (DMOs) | Only DMOs mapped to at least one Data Lake Object (DLO) in the production org appear in the asset picker. Reused DMOs are locked and read-only. You cannot modify their underlying metadata or schema, but you can build new visualizations and blend them with local data files. |
| Semantic Data Models (SDMs) | You can edit and extend reused SDMs in your exploratory org. If you lack access to parts of the underlying production SDM (such as unmapped or restricted DMOs), the system omits those restricted objects, relationships, and dependencies from your reused copy. |
| Visualizations | You can edit and clone reused visualizations within your exploratory org. |
| Dashboards | You can edit and clone reused dashboards. Dashboards can include assets sourced from multiple data spaces when the underlying DMOs are actively mapped and you have permission to each data space. |
| Asset Lifecycle & Permissions | Copied production assets remain available in the exploratory org, and you can remove them at any time. If a reused asset is deleted at the source or your source permissions change, the asset becomes unavailable in your exploratory org. Exploratory org owners are responsible for removing unavailable assets. |

1. Open a workspace in your exploratory org.
2. Select an asset type to add:
    1. Click **Add** in the upper-right corner and select an asset type from the menu.
    2. If the workspace is empty, click any asset card on the canvas.
3. Select **Add Existing** or **Create New** depending on the asset:
    1. To reuse an existing asset, locate the Add Existing section and select the relevant asset category, such as Data Object.
4. Use the filters to find the asset you want to reuse:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Available filters depend on the asset type that you’re adding. The image and table reflect options available when adding data assets.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d56811e189">Asset</th>
                <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d56811e192">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Asset" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d56811e189 ">Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d56811e192 ">
                  <p style="margin-bottom:0;">Use the toggle to select an org.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Asset" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d56811e189 ">Data Space</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d56811e192 ">Select a specific data space.</td>

              </tr>
              <tr class="">
                <td data-label="Asset" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d56811e189 ">Workspace</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d56811e192 ">Select a production workspace.</td>

              </tr>
              <tr class="">
                <td data-label="Asset" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d56811e189 ">Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d56811e192 ">
                  <p style="margin-bottom:0;">Filter by asset type.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Selecting a production asset to an exploratory org.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_home_workspace_personal_org_reuse.png)
5. Select the checkbox next to the asset that you want to add, then click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Reused assets appear with an icon and tooltip.

#### See Also

- [Exploratory Org Capabilities in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_po_capabilites.htm&language=en_US)
- [Create Visualizations and Dashboards in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create.htm&language=en_US)
- [Tableau Next Workspaces](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&language=en_US)