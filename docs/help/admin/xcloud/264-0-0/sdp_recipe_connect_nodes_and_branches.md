---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15b5033cd391eaf21bc6d1c7ff766b5a8965749003cb1282b9f2afc3c6aaf97b
title: Connect and Reorganize Nodes or Branches in a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_connect_nodes_and_branches.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_connect_nodes_and_branches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a89212f09abe6807c67b0f3bbe237afa6711b8c7c6506c99b351a4d22109be46
description: In Salesforce Data Pipelines, connect disconnected nodes or branches to join or append data from any node to any other node in a Data Prep recipe. You can also create a branch at an intermediate node, and join or append it to another path in the recipe.
products:
  - Cross Cloud
release: "264"
---
# Connect and Reorganize Nodes or Branches in a Recipe

In Salesforce Data Pipelines, connect disconnected nodes or branches to join or append data from any node to any other node in a Data Prep recipe. You can also create a branch at an intermediate node, and join or append it to another path in the recipe.

1. To create a branch and join or append it to another path, hover over a node to see the Branch button (![Branch button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_branch.png)). Then drag the Branch button on top of a node in the other path.
    
    ![Drag the Branch button on top of the node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_graph_connect_branch.png)
    
    In the Connect Nodes box, select whether to join or append the data.
    
    ![The Connect Nodes box shows a Join and Append option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_graph_connect_branch_dialog.png)
2. To join or append data to another node, drag the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_Add.png)) for a node or a Branch button on top of the predecessor.
    
    ![Drag the Add Node button on top of the Account predecessor node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_graph_connect_predecessor.png)
    
    Then select whether to join or append the data in the Connect Nodes box. This graph joins aggregated account data back to the account records.
    
    ![The Aggregate Node is joined to the Account predecessor node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_graph_connect_predecessor_result.png)
3. To make the flow of data easier to view, reposition the recipe nodes in the graph.
    
    Select and move individual nodes, or drag your mouse to select as many nodes as you want. Pull the group of nodes around to rearrange, or delete them all at once.
    
    ![Select multiple nodes simultaneously to move or delete them as a group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_graph_grab_multiple.png)
    
    For example, you can move upstream nodes after a downstream node in the graph, where nodes flow right to left.
    
    ![The data from the input nodes flow left and the remaining nodes flow right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_graph_backward.png)