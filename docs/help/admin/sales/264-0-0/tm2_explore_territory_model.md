---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b1307e3d47abcdba684ae8258fe4b61290c1d606c704e0e9fff3e5796c39c8a
title: Explore Your Company’s Territory Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_explore_territory_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_explore_territory_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35ae830265d96eaf11c417bb3bde947d81ed35a713fb4a419bfcbf02b6219b09
description: A territory model includes a hierarchy and a list view of parent and child territories. Drill down to get important details on individual territories, including assigned accounts.
products:
  - Sales Cloud
release: "264"
---
# Explore Your Company’s Territory Model

A territory model includes a hierarchy and a list view of parent and child territories. Drill down to get important details on individual territories, including assigned accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40094e73">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40094e73 ">To view an active territory model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40094e73 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Territory Models in the Quick Find box, then select **Territory Models**. The list view displays your org’s active territory model. Click the model’s label if you want to view its detail page. Along with other details, this page tells you the last time account assignment rules were run to realign the territory.
2. From the list view, click the model’s **View Hierarchy** link.
3. Click **Tree View** to expand and explore the hierarchy tree.
4. Within the hierarchy, click a territory label to view its detail page, where you can identify its territory type, assigned users and their access levels, assignment rules, and forecast manager.
5. From the top of the page, navigate back to the model’s territory hierarchy and check out its other territories.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")
- [Territory Hierarchy](https://help.salesforce.com/s/articleView?id=sales.tm2_territory_hierarchy.htm&release=264.0.0&type=5 "The territory hierarchy shows a model’s territory structure and serves as its main interaction point. Start from the hierarchy to create, edit, and delete territories; run assignment rules for territories, and navigate to territory detail pages for more information. From the hierarchy, you can also assign territories to opportunities, run assignment rules at the model level, and activate or archive the model. The forecasts hierarchy for territory forecasts is based on your territory hierarchy in the active territory model.")