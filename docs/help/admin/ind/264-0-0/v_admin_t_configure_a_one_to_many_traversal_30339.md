---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96ff7ca20794937eb71fc8067a17dbf500c6fc64c25ea1fa87ef97c1a566f989
title: Configure a One-to-Many Traversal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_configure_a_one_to_many_traversal_30339.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_a_one_to_many_traversal_30339.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee4a937301873ad4906c5ed1816e7a0bc4e3724e326813f26f66dd629cd95cff
description: Some graph types, such as hierarchy graphs, support only one-to-many relationships. To configure a one-to-many traversal, you must specify the object types, the field that defines the relationship between them, and a default value representing the strength of the relationship.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure a One-to-Many Traversal

Some graph types, such as hierarchy graphs, support only one-to-many relationships. To configure a one-to-many traversal, you must specify the object types, the field that defines the relationship between them, and a default value representing the strength of the relationship.

1. Click the traversal line, then click **Add Traversal**.
    
    The traversal configuration appears in the Edit Configuration pane.
2. Change the **Select Traversal Type** setting to **One to Many**.
3. In the **Traversal Name** field, enter the name of a new Relationship Graph Traversal.
    
    As a best practice, give it a name that references the Graph Name and the relationship, for example, Doctors and Patients - Primary Insurance.
4. Select a **Source Object API Name** and a **Target Object API Name**.
    
    These must match the object types of the nodes at either end of the traversal, such as Account and Contact. The target object has the field that references the source object, such as AccountId.
5. Select a **Target Object Field**.
    
    This is an Id field that references the source object, such as AccountId.
6. Enter a **Source Label**, for example, Insures.
7. Enter a **Target Label**, for example, Insured By.
8. Enter a **Default Strength Value**.
9. Select a **Start Date Field** and/or an **End Date Field** of the target object. This is optional.
    
    For a Timeline graph, a **Start Date Field** is required and an **End Date Field** is optional.
10. Click **Create**.