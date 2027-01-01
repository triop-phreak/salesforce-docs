---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ea468d97b77abe8ae97762393724e127cb5ff7234f928425de656ce5611169a
title: Configure a Party Relationship Traversal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_configure_a_party_relationship_traversal_30392.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_a_party_relationship_traversal_30392.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdb6b0f302c0b0777b6165711897a41d86f5e728dc90f1e0b303d669b251565e
description: To configure a Party Relationship traversal, you must specify the Relationship Type, a name, a default strength value, and object fields.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure a Party Relationship Traversal

To configure a Party Relationship traversal, you must specify the Relationship Type, a name, a default strength value, and object fields.

1. Click the traversal line, then click **Add Traversal**.
    
    The traversal configuration appears in the Edit Configuration pane.
2. Make sure that **Select Traversal Type** is set to **Many to Many**.
3. In the **Relationship Object** field, type partyr and select namespace\_\_PartyRelationship\_\_c.
    
    For example, if the namespace is vlocity\_ins, select the vlocity\_ins\_\_PartyRelationship\_\_c object.
4. From the **Select Party Relationship Type** list, select the name of the Relationship Type.
5. In the **Traversal Name** field, enter the name of a new Relationship Graph Traversal.
    
    As a best practice, give it a name that references the Graph Name and the relationship, for example, Doctors and Patients - Patient Of.
6. Enter a **Source Label**, such as Provides Care For.
7. Enter a **Target Label**, such as Patient Of.
8. Enter a **Default Strength** value.
9. Change mappings of relationship fields to traversal fields. This is optional for the fields not listed in these steps.
    
    Some mappings are hard-coded and grayed out. Others are pre-mapped but editable. For details about these fields, see Relationship Graph Traversal Object Fields and Mappings.
10. Select and order the object fields to include in the graph:
    
    - Use the right arrow icon to move object fields from the **Available** list to the **Selected** list.
    - Use the up and down arrow icons to reorder the object fields in the **Selected** list.
11. Click **Create**.