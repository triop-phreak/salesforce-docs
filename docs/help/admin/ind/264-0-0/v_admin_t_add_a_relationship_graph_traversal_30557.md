---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 961096b814a57e9bce3cb6ee9e329ca3c6f51256219628683c959746073d6b15
title: Add a Relationship Graph Traversal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_add_a_relationship_graph_traversal_30557.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_add_a_relationship_graph_traversal_30557.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78758b70d96637bbb3b6328327ccf9936d7030d76d7de3f8d29051819fa70399
description: In some graphs, the same two object types can have more than one type of relationship. For example, two Contacts can be friends, relatives, coworkers, a manager and a subordinate, and so on. You can add parallel traversals to the same two nodes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add a Relationship Graph Traversal

In some graphs, the same two object types can have more than one type of relationship. For example, two Contacts can be friends, relatives, coworkers, a manager and a subordinate, and so on. You can add parallel traversals to the same two nodes.

After you configure the first traversal on a line, the number 1 appears above the line. As you add traversals, this number increases to show the number of traversals on that line.

1. Click the traversal line.
2. Click **Add Traversal**.
3. Configure the new traversal. See one of these topics:
    
    - Configure a One-to-Many Traversal
    - Configure a Party Relationship Traversal
    - Configure a Custom Junction Object Traversal