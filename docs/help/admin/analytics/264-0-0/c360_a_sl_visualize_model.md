---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13363e44d640afb321afa3d05d8a5b45ada2157036c54f7e91c44b19cdf72288
title: Visualize Your Semantic Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_visualize_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_visualize_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9bb861d138fb2cdcca1250d1108b360090402d4ec3edc722d69c7c9fe17ee1f
description: View an interactive entity-relationship diagram (ERD) of your semantic model.
products:
  - Data 360
release: "264"
---
# Visualize Your Semantic Model

View an interactive entity-relationship diagram (ERD) of your semantic model.

1. Open the ERD Visualization and right-click `model.json` in your model folder.
2. Select **Visualize Local ERD**.
    
    The ERD displays:
    
    - Nodes representing data objects and logical views with Salesforce-themed icons
    - Edges representing relationships (joins) between entities
    - Interactive elements for exploring your model
3. Interact with the ERD.
    
    - Click a node to open a sidebar with the entity's dimensions, measurements, and calculated fields.
    - Click an edge to view relationship details including cardinality and join fields.
    - Use **Jump to Code** from the sidebar to navigate directly to the entity's JSON definition.
    
    Use graph controls to **Fit All**, **Reset Zoom**, or **Re-layout** the diagram. Node positions are automatically saved and restored between sessions.
4. (Optional) Organize or autogenerate groupings.
    
    To organize data objects into visual groups based on naming conventions:
    
    1. Right-click `model.json`.
    2. Select **Auto-Generate Groups**.
        
        The extension analyzes object names and creates logical groupings in the ERD.