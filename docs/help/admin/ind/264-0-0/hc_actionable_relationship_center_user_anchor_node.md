---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a5947c12e56a9e5ee0f4608ff73614e47be7b77809a6392ee40e2ceb7a0390
title: Follow the Anchor Node Indicator Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_actionable_relationship_center_user_anchor_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_actionable_relationship_center_user_anchor_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bddd142eb02832ddb0d3fd756bd42fa0c93fe42667426bebe0b3524b8b42374
description: View and trace the anchor node path from any point in the graph using the anchor node icon.
products:
  - Health
release: "264"
---
# Follow the Anchor Node Indicator Path

View and trace the anchor node path from any point in the graph using the anchor node icon.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226741e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226741e66 ">To view the ARC graph on an object’s record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226741e66 ">“View” and “Modify All Records” on the object for which ARC is
              configured</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the anchor node object’s record page.
2. In the ARC Relationship Graph, click the anchor node to see its immediate parent and child entities.
3. When you select a node that’s not the anchor node, the connector to the node is highlighted.
4. Track the anchor node path from any point in the graph by following ![Anchor Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/arc_anchor_help.png) on the nearest entity that’s a direct or indirect parent of the anchor node. Click the record of the parent entity with the anchor icon, and follow the indicator path to reach the anchor node.