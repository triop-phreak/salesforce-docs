---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7136e49aacd48f4d20763826c9492e3ec7b61f35f69776027a12091c3d039e0f
title: Include Related Object Fields in a Relationship Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_include_related_object_fields_in_a_relationship_graph_30586.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_include_related_object_fields_in_a_relationship_graph_30586.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a12903b30ab13450561921bb622d34c0927702e6d0aa5dda0c4e42cd156415b4
description: Although a Relationship Graph node retrieves from a single object type, and a traversal from two objects types, you can select specific fields in other related objects. For example, in a Contact node, you can retrieve the Name of the Account associated with the Contact.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Include Related Object Fields in a Relationship Graph

Although a Relationship Graph node retrieves from a single object type, and a traversal from two objects types, you can select specific fields in other related objects. For example, in a Contact node, you can retrieve the Name of the Account associated with the Contact.

Before You Begin

- Perform the Workflow for Creating a Relationship Graph Template.
- [Create a Custom Object Tab](https://help.salesforce.com/s/articleView?id=sf.creating_custom_object_tabs.htm&language=en_US) for Relationship Graph Node Types or Relationship Graph Traversals if it doesn't already exist.

To select related object fields in a node, you must manually edit the Field List in the Relationship Graph Node Type record. To select related object fields in a traversal, you must manually edit the field values in the Relationship Graph Traversal record.

For more information about relationship names and other relevant topics, see [Relationship Queries](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships.htm) in the Salesforce help. Relationship Graph Node Types support only child-to-parent relationship queries up to five levels.

1. Open the App Launcher and then select **Relationship Graph Node Types** or **Relationship Graph Traversals**.
2. Click the name of the Relationship Graph Node Type or Relationship Graph Traversal to which you want to add one or more related object fields.
3. In a Relationship Graph Node Type, click the pencil (Edit) icon for the **Field List**. In a Relationship Graph Traversal, click the pencil (Edit) icon for the field with the value you want to change.
    
    Field names in the **Field List** are comma-separated and quoted. For example, a Field List for a Contact node might look like this:
    
    ```
    ["Id","Name","Birthdate"]
    ```
4. Add the related object fields using relationship notation.
    
    For example, you can retrieve the Name of the Account associated with a Contact in the **Field List**:
    
    ```
    ["Id","Name","Birthdate","Account.Name"]
    ```
    
    For custom fields, the relationship name matches the name of the field that references the parent object, except that the relationship name ends with `__r` instead of `__c`, for example `Account.vlocity_ins__PrimaryContactId__r.Name`.
5. Click **Save**.

In the Relationship Graph Admin Config Tool, you can display related object fields and use them in filters.