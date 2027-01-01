---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fc905f4b5bac3e6c39c349212aab2009a6f9e800f3b7eb0b847016f4f7ad0f9
title: Configure a Relationship Graph Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_configure_a_relationship_graph_node_30302.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_a_relationship_graph_node_30302.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3bb78e6c2a3485126074a8d8af5cfab17b44be6abf8733dc57ecbd5fd9480c9
description: To configure a node, you must select an object type, specify a name, and select fields.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure a Relationship Graph Node

To configure a node, you must select an object type, specify a name, and select fields.

1. Click the node. The node configuration appears in the Edit Configuration pane.
2. In the **Select Object Type** field, type a partial or full object type name and select it from the list.
3. In the **Graph Node Type Name** field, enter the name of a new Relationship Graph Node Type.
    
    As a best practice, give it a name that references the Graph Name and the object type, for example, Doctors and Patients - Contacts.
    
    To reuse an existing node configuration for another node of the same type, select it from the **Select Available Node Type** drop-down. (If you haven't configured any nodes yet, no node types are listed.)
4. Select and order the object fields to include in the graph:
    
    - Use the right arrow icon to move object fields from the **Available** list to the **Selected** list.
    - Use the up and down arrow icons to reorder the object fields in the **Selected** list.
    
    To add fields from related objects, see Include Related Object Fields in a Relationship Graph.
5. Click **Create**.