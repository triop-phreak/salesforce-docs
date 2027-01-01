---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8b4059ab18679e93816f87121cade2cb7081ab5fda0d1888db3df839c7a0ad1
title: Connect and Reorganize Nodes or Branches in a Batch Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_connect_nodes_and_branches.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_connect_nodes_and_branches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb00e96e5e271e58d7150e2beaf1d975d6239f38ed7cff4f9c9ef6c8bb2431ed
description: Connect disconnected nodes or branches to append data from any node to any other node in a batch data transform. You can also create a branch at an intermediate node, and append it to another path in the batch data transform.
products:
  - Data 360
release: "264"
---
# Connect and Reorganize Nodes or Branches in a Batch Data Transform

Connect disconnected nodes or branches to append data from any node to any other node in a batch data transform. You can also create a branch at an intermediate node, and append it to another path in the batch data transform.

1. To create a branch and join or append it to another path, hover over a node to see the Branch button (![Branch button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_branch.png)). Then drag the Branch button on top of a node in the other path.
    
    ![Drag the Branch button on top of the node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_connect_branch.png)
    
    1. In the Connect Nodes box, select to append the data.
        
        ![The Connect Nodes box shows a Join and Append option.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_connect_nodes.png)
2. To append data to another node, drag the Add Node button (![Add Node button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_Add.png)) for a node or a Branch button on top of the predecessor.
    
    ![Drag the Add Node button on top of the Account predecessor node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_connect_predecessor.png)
    
    1. Then select to append the data in the Connect Nodes box. This canvas joins aggregated account data back to the account records.
        
        ![The Aggregate Node is joined to the Account predecessor node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_predecessor_result.png)
3. To make the flow of data easier to view, reposition the data transform nodes in the canvas. Select and move individual nodes, or drag your mouse to select as many nodes as you want. Pull the group of nodes around to rearrange, or delete them all at once.
    
    ![Select multiple nodes simultaneously to move or delete them as a group.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_integrate_canvas_grab_multiple.png)
    
    For example, you can move upstream nodes after a downstream node in the canvas, where nodes flow right to left.
    
    ![The data from the input nodes flow left and the remaining nodes flow right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_batch_transform_canvas_backward.png)