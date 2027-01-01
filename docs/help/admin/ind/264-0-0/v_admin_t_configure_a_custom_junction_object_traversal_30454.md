---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 994e9338330882796773fd1284558c77bf8890dd907b5d53ff79834d8964dff0
title: Configure a Custom Junction Object Traversal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_configure_a_custom_junction_object_traversal_30454.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_a_custom_junction_object_traversal_30454.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 149f0da4eec88861945370e84b90aec32481062781a69c728cc557d3d5f4110b
description: To configure a Custom Junction traversal, you must specify the Relationship Object, a name, and all the required field mappings.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure a Custom Junction Object Traversal

To configure a Custom Junction traversal, you must specify the Relationship Object, a name, and all the required field mappings.

1. Click the traversal line, then click **Add Traversal**.
    
    The traversal configuration appears in the Edit Configuration pane.
2. Make sure that **Select Traversal Type** is set to **Many to Many**.
3. In the **Relationship Object** field, type part of the object type name and select it from the list.
4. In the **Traversal Name** field, enter the name of a new Relationship Graph Traversal.
    
    As a best practice, give it a name that references the Graph Name and the relationship, for example, Doctors and Patients - Medical Group Of.
5. In the **Source Object Field** field, type part of the field name and select it from the list.
    
    This is the field in the relationship object that references the Id of the source object.
6. In the **Target Object Field** field, type part of the field name and select it from the list.
    
    This is the field in the relationship object that references the Id of the target object.
7. In the **Strength Field** field, type part of the field name and select it from the list.
8. Enter a **Source Label**, such as Medical Group Of.
9. Enter a **Target Label**, such as Works for Medical Group.
10. Enter a **Default Strength** value.
11. Map relationship fields to traversal fields. This is optional for the fields not listed in these steps.
    
    For details about these fields, see Relationship Graph Traversal Object Fields and Mappings.
12. Select and order the object fields to include in the graph:
    
    - Use the right arrow icon to move object fields from the **Available** list to the **Selected** list.
    - Use the up and down arrow icons to reorder the object fields in the **Selected** list.
13. Click **Create**.