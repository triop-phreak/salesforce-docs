---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ee2f66cf13bdc603a6c23cdc7fe919b7c6b80df7625780a35bec1e1a717a1ab
title: Drilling Down and Up in a Cube Data Source Hierarchy
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cfe434f1bff856ad08f77ccc38b7830338e57f9c584b1c51c1c350abd4db2b8
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Drilling Down and Up in a Cube Data Source Hierarchy

**Note**: The following applies only to certain multidimensional data sources.

Multidimensional (cube) data sources contain hierarchies. One of the most useful ways to navigate hierarchies is to drill down or drill up. For example, if you are examining the sales totals for various years, you can then drill down and view sales for all of the months within each year. Alternatively, if you are examining sales totals for all months, you can then drill up and view the sales for each year.

## Hierarchies in cube data sources

**When connected to cube data sources, you cannot create or customise hierarchies in Tableau**. Hierarchies must be created in the cube **before** you connect to it in Tableau.

Hierarchies appear with the following icon in the Data pane: ![cube\_hierarchy1.png](/tableau/current/en-gb/pro/desktop/en-gb/Img/cube_hierarchy1.png)

You can see an example of a hierarchy below:

![Expanded Product Category hierarchy with product categories, subcategories and product names.](/tableau/current/en-gb/pro/desktop/en-gb/Img/cube_hierarchy2.1.png)

**Note**: You can only drill up or down in fields that are part of a hierarchy.

## Drill up and down for **all** dimension members in a hierarchy

To drill up or down for all dimension members in a hierarchy:

- On the Columns or Rows shelf, or the Marks card, click the plus sign (+) on a field to drill down, or the minus sign (-) to drill up.
    
    ![ Drill up or down for all dimension members in a hierarchy.](/tableau/current/en-gb/pro/desktop/en-gb/Img/cube_hierarchy5.gif)

## Drill up and down for **individual** dimension members in a hierarchy

To drill down and drill up for individual dimension members in a hierarchy:

- Right-click a table header and select Drill Down or Drill Up .
    
    ![Drill down and drill up for individual dimension members in a hierarchy.](/tableau/current/en-gb/pro/desktop/en-gb/Img/cube_hierarchy6.gif)
    
    This is often referred to as non-uniform drill down because you expose only the members of interest instead of exposing all the members of a given level.
    
    For example, you can see the difference between drilling down for all dimension members and drilling down for individual dimension members below.
    
    **Individual dimension member: Bikes**
    
    ![A table displaying sales amounts categorised by product categories and subcategories.](/tableau/current/en-gb/pro/desktop/en-gb/Img/cube_hierarchy3.png)
    
    **All dimension members**
    
    ![A table showing sales amounts categorised by product subcategories.](/tableau/current/en-gb/pro/desktop/en-gb/Img/cube_hierarchy4.png)

One reason to use a non-uniform drill down is if your data source has a ragged hierarchy (asymmetric layout). You also might want to view the children for just the member of interest.

**Note**: Drilling down and drilling up results in filtering the data.