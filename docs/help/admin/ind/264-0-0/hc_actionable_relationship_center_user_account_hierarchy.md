---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be6c6898bbaece7921441827996d09ff702a707db83dc41e8fc2b32b01e302f3
title: View Account Hierarchy in Actionable Relationship Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_actionable_relationship_center_user_account_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_actionable_relationship_center_user_account_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 121805b05cdf0286783c186344dc46eb080648d52d91f8475ef54a9833b4e56d
description: Easily find the starting point of a graph and view its related entities in upward and downward hierarchy using bi-directional navigation. View the corresponding records of each object, and filter records according to your requirements.
products:
  - Health
release: "264"
---
# View Account Hierarchy in Actionable Relationship Center

Easily find the starting point of a graph and view its related entities in upward and downward hierarchy using bi-directional navigation. View the corresponding records of each object, and filter records according to your requirements.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150019e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150019e66 ">To view the ARC graph on an object’s record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150019e66 ">“View” and “Modify All Records” on the object for which ARC is
              configured</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the anchor node object’s record page.
2. In the ARC Relationship Graph, view the anchor node record, along with its parent account (one level up), and child accounts (one level down). Use bi-directional navigation to view the full structure.
3. To view the complete upward hierarchy of an anchor node, click the immediate parent of the anchor node. The graph shifts to the right to keep the node you’ve selected at the center. This node at the center of the graph displays its child node (the anchor node and its sibling) and its parent nodes.
4. Click each node’s parent to reach the topmost node. At the topmost node, you only see its child records.
5. To view the complete downward hierarchy of an anchor node, click the child record of the anchor node. The graph shifts to the left to keep the node you’ve selected at the center. This node at the center of the graph displays its parent node (the anchor node) and its child nodes.
6. Click each node’s child to reach the lowermost node. At the lowermost node, you only see its parent records.
7. To optimize the graph display, you can see a maximum of 3 records at a time. For objects with more than 3 records, the number is displayed as 3+. Click **Show More** to see the full list of records.
8. Each container has multiple records, and this number is indicated next to each object.