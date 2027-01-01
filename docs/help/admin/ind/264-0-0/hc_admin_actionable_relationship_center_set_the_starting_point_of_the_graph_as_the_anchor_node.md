---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 887c794bde1218617f21aa0acf657e29d25a91045a4ce562256251a20afb0090
title: Configure the Anchor Node in a Graph Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_actionable_relationship_center_set_the_starting_point_of_the_graph_as_the_anchor_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_actionable_relationship_center_set_the_starting_point_of_the_graph_as_the_anchor_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1beb792d36c9780744ab95ebe8ebbe51f592aea542bbf681c619b2f15a81f6c6
description: To help users visualize the hierarchical structure of entities, create a graph type in the ARC Builder, and then assign an object as the starting point of the graph. This object is the anchor node. Add its child objects and select the field in each child object that has a lookup to its immediate parent node.
products:
  - Health
release: "264"
---
# Configure the Anchor Node in a Graph Type

To help users visualize the hierarchical structure of entities, create a graph type in the ARC Builder, and then assign an object as the starting point of the graph. This object is the anchor node. Add its child objects and select the field in each child object that has a lookup to its immediate parent node.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151083e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151083e66 ">To enable relationship groups:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151083e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151083e66 ">To access Health Cloud objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151083e66 ">Health Cloud Foundation</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph**.
3. In the New Relationship Graph window, click **Default Templates**, and then click **New**.
4. Click **Create Graph**.
5. In the Properties pane, add the following:
    1. Add a label. The name is auto-populated.
    2. For Graph Type, select Horizontal Hierarchy.
    3. To field and sort fields in a record, select **Customize View**.
    4. In the ARC builder, click the new node.
    5. In the Properties pane, select an object for the anchor node. For example, select Account.
        
        ![The Account object set as the anchor node in the ARC Builder, with two Healthcare Facilities as its children.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/med_tech_anchor_node.png)
    6. To set the new node as the anchor, click **Assign as Anchor Node**, and click **Set**.
    7. Select the criteria for sorting.
    8. In the Builder, click ![Plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/arc_plus.png) to add a child node.
    9. Select the object for the child node. For example, select Healthcare Facility.
    10. For Parent Node Lookup Field, select the field that has a lookup to the parent object of that node.
        
        When you add an object that doesn’t have a lookup to its preceding parent node, the Parent Node Lookup Field is disabled. In such scenarios, delete the invalid node and try again.
    11. To display child records in the same container as the parent (split container), click **Show Child Records**.
    12. Save your changes.
    13. To create more nodes, repeat the steps (h) to (j).