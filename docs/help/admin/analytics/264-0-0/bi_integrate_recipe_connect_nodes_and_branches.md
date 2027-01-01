---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3713bbe830fa651053090b0d5a8136407eb7379cf27065a4fa1dcca0bd77faff
title: Connect and Reorganize Nodes or Branches in a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_recipe_connect_nodes_and_branches.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_connect_nodes_and_branches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aa53076fb691669f9400c6f47add24230658be043b8b610dc63210d6bbe2afa
description: In CRM Analytics, connect disconnected nodes or branches to join or append data from any node to any other node in a Data Prep recipe. You can also create a branch at an intermediate node, and join or append it to another path in the recipe.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Connect and Reorganize Nodes or Branches in a Recipe

In CRM Analytics, connect disconnected nodes or branches to join or append data from any node to any other node in a Data Prep recipe. You can also create a branch at an intermediate node, and join or append it to another path in the recipe.

1. To create a branch and join or append it to another path, hover over a node to see the Branch button (![Branch button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_branch.png)). Then drag the Branch button on top of a node in the other path.
    
    ![Drag the Branch button on top of the node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_graph_connect_branch.png)
    
    In the Connect Nodes box, select whether to join or append the data.
    
    ![The Connect Nodes box shows a Join and Append option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_graph_connect_branch_dialog.png)
2. To join or append data to another node, drag the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_Add.png)) for a node or a Branch button on top of the predecessor.
    
    ![Drag the Add Node button on top of the Account predecessor node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_graph_connect_predecessor.png)
    
    Then select whether to join or append the data in the Connect Nodes box. This graph joins aggregated account data back to the account records.
    
    ![The Aggregate Node is joined to the Account predecessor node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_graph_connect_predecessor_result.png)
3. To make the flow of data easier to view, reposition the recipe nodes in the graph.
    
    Select and move individual nodes, or drag your mouse to select as many nodes as you want. Pull the group of nodes around to rearrange, or delete them all at once.
    
    ![Select multiple nodes simultaneously to move or delete them as a group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_graph_grab_multiple.png)
    
    For example, you can move upstream nodes after a downstream node in the graph, where nodes flow right to left.
    
    ![The data from the input nodes flow left and the remaining nodes flow right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_graph_backward.png)