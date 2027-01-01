---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0664ac30f166ccaabaad838850deac489c7c4ac639742964d2fd4ca49737e753
title: Limit the Levels Within the Relationship Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_limit_the_levels_within_the_relationship_graph_32383.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_limit_the_levels_within_the_relationship_graph_32383.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89e40724e4dc5016044e2034ec4eb690e6bd02a1a54d311ad0793604c446ea20
description: The Relationship Graph shows a graph of all party model records associated with accounts and contacts. You can limit the levels displayed to display the relationship graph only at certain levels, regardless of the party records with the record.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Limit the Levels Within the Relationship Graph

The Relationship Graph shows a graph of all party model records associated with accounts and contacts. You can limit the levels displayed to display the relationship graph only at certain levels, regardless of the party records with the record.

You can control the number of levels displayed in a relationship graph using custom settings or component configuration. For more information about component configuration, see Configure Relationship Graph Properties.

The level value is the depth from the root object to the child object. For example, if the value is one, only the first-level children appear. You can set the value for each Visualforce page. For example, for a page named OpportunityHierarchy, the setting is OpportunityHierarchy.MaxLevelsInGraph = 1. This displays the first-level children. If OpportunityHierarchy.MaxLevelsInGraph = 2, then the second-level children appear.

To set up a custom setting to limit the Relationship Graph levels:

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to UISettings, click **Manage**.
4. Click **New**.
5. Enter the following information:
    
    - In the **Name** box, enter the object name, followed by hierarchy, for example ContactHierarchy.
    - In the **Key** box, enter the object name, then Hierarchy.MaxLevelsInGraph. For example, to create the setting for the Contact object, enter ContactHierarchy.MaxLevelsInGraph.
    - In the **Value** box, enter the number of levels to display.
        
        For example, enter 1 to show only one level on the graph.
6. Click **Save**.