---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8f071c8439e7e01187d21212d1346b17b3a0568ec4cfaf735d1ed533e6a2000
title: Manage Access to Assets in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_share_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_share_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb26da9a7bba15e7c370660ec2d1420494b4476926baca840ba2337b9c3f7ebc
description: Manage access to workspaces, dashboards, visualizations, and semantic models in Tableau Next. Use the share option to add or remove viewers or editors for an asset. Access to data model objects and data lake objects is controlled in Data 360.
products:
  - Tableau Next
release: "264"
---
# Manage Access to Assets in Tableau Next

Manage access to workspaces, dashboards, visualizations, and semantic models in Tableau Next. Use the share option to add or remove viewers or editors for an asset. Access to data model objects and data lake objects is controlled in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Workspaces, dashboards, visualizations, and semantic models are, by default, private to the users who create them. To let other users view or edit an asset, share it with them. Assets can be shared with analytics groups. You can also set the general access for the asset so that all users in an org can view or edit the asset.

The access roles for an asset are viewer, editor, and owner. Viewers can interact with the asset, ask questions about the asset and get answers, and see all the fields that the asset uses. Editors can modify the asset. Owners can delete and share the asset.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:57.14285714285714%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d19871e65">Action</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d19871e68">Viewer</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d19871e71">Editor</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d19871e74">Owner</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e65 ">View and interact</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e68 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e71 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

          <td data-label="Owner" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e74 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e65 ">See who has access</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e68 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e71 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

          <td data-label="Owner" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e74 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e65 ">Modify and save</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e68 ">&nbsp;</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e71 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

          <td data-label="Owner" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e74 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e65 ">Share</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e68 ">&nbsp;</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e71 ">&nbsp;</td>

          <td data-label="Owner" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e74 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e65 ">Delete</td>

          <td data-label="Viewer" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e68 ">&nbsp;</td>

          <td data-label="Editor" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e71 ">&nbsp;</td>

          <td data-label="Owner" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d19871e74 ">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/checkmark.png" alt="Check Mark"></div>
          </td>

        </tr>
      </tbody>
    </table>

The creator of an asset and users who reuse that asset have the owner role.

## Access for semantic models

To access a semantic model, users must also have access to the data space that the model belongs to. For information about adding users to a data space, see [Assign a Data Space Permission Set to a Data 360 User](https://help.salesforce.com/s/articleView?id=data.c360_a_assign_permission_set.htm&language=en_US).

Some semantic models extend existing semantic models. If the semantic model that you share extends a base model, users can’t view that semantic model unless they have access to the base model.

By granting users access to a semantic model, you grant those users access to the metrics that are part of that semantic model. You can't manage ‌access for individual metrics.

## Access for data model objects and data lake objects

Access to data model objects and data lake objects is controlled by tags and policies set in Data 360. For more information about how data policies work with Tableau Next, see [Data Governance and Sharing in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_governance.htm&release=264.0.0&type=5 "Tableau Next has a multi-layered access control structure powered by flexible Salesforce permission sets, Data 360 governance policies, and sharing settings on each Tableau Next asset."). If users have access to a visualization but don’t have access to the data that the visualization is based on, they can access the visualization URL, but they don’t see the visualization.

- **[Share Assets in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_share_assets.htm&release=264.0.0&type=5)**  
    Share and grant other users access to workspaces, dashboards, visualizations, and semantic models in Tableau Next. You can grant users and groups access to an asset, and you can set the general access for an asset for all users in an org.
- **[Remove Access for Assets in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_share_remove_access.htm&release=264.0.0&type=5)**  
    Remove access to a workspace, dashboard, visualization, or semantic model so that users can no longer view or edit that asset in Tableau Next. You can remove access for individual users, and you can restrict the general access for the asset so that only users who are individually added can access the asset.
- **[Copy a Link to a Visualization or Dashboard in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_share_copy_link.htm&release=264.0.0&type=5)**  
    Get a link to a Tableau visualization or dashboard in its current or default view. The current view is the visualization or dashboard as you see it, with any modifications you’ve made. The default view is the visualization or dashboard without filters, selections, or other modifications applied.