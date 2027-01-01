---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 725e5055308eaab7c659299b61d42496131fb513486867215e26d068005af591
title: Configure Show Child Records on an ARC Relationship Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_configure_show_child_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_configure_show_child_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9ca43fc19a0155a30af692d4a626c50232ad43554b929febf331f6622b978cf
description: Show all child records with a parent record on an ARC Relationship Graph to let your users see relationship data in a single, unified view. When users view the ARC Relationship Graph on a record page, child records automatically show in the same node as the parent node, and users don’t have to click a record to see the child records.
products:
  - Manufacturing
release: "264"
---
# Configure Show Child Records on an ARC Relationship Graph

Show all child records with a parent record on an ARC Relationship Graph to let your users see relationship data in a single, unified view. When users view the ARC Relationship Graph on a record page, child records automatically show in the same node as the parent node, and users don’t have to click a record to see the child records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2053e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2053e65 ">To show child records on ARC graphs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2053e65 ">
              <span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View
                  permissions information.</a>
              </span>
            </td>

          </tr>
        </tbody>
      </table>

Show child records saves users time. For example, if you have a parent account with multiple related accounts, and you need to show the employees of each related account, turn on **Show Child Records** setting in the Relationship Graph builder and add contact as the child node. When you view the ARC Relationship Graph on an account, all contacts are shown in the graph.

![ARC graph show child records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/fsc_arc_show_child_records_graph.PNG)

1. From Setup, in the Quick Find box, enter Relationship Graphs, and then select **Relationship Graphs**.
2. Click **New Relationship Graph** or edit an existing graph.
3. Create a new node or select an existing node.
4. On the Properties tab, select **Show Child Records**.
    
    When Show Child Records is turned on, a node can have only 1 child node.
    
    ![Show child records ARC graph](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/fsc_arc_show_child_records.PNG)
5. Configure the node Properties, Display, and Actions tabs.
6. Click the child node below the parent node.
7. Configure the child node Properties, Display, and Actions tabs.
8. Save your changes.

#### See Also

- [Create a Relationship Graph in Actionable Relationship Center](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&release=264.0.0&type=5 "Show how records relate to each other.")