---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53fa677fbc6304d18e0e7ddedd28d778e3e1c0c9621a71ae736af47a9e1416fd
title: Build a Multi-Fact Relationship Data Model
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/datasource_mfr_build.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/datasource_mfr_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04d9075ce773505592cd2cf437260c50f96adde62c4f5b3345695c496f173aa2
description: Build a multi-fact relationship data model using multiple base tables connected by shared tables.
products:
  - Tableau Desktop
  - Tableau Public
---
[Skip to main content](#main-content)

# Build a Multi-Fact Relationship Data Model

Analysis often involves bringing together tables of data that don't have a direct relationship to each other yet both relate to the same, common information such as date or location. This type of analysis is sometimes referred to as multi-fact analysis with shared dimensions.

To perform this kind of analysis in Tableau, create a data source that uses multiple base tables connected by shared tables.

- _Base tables_ are the left-most tables in the data model on the Data Source tab. For guidance on how to determine which tables to use as base tables, see [When to Use a Multi-fact Relationship Model](https://help.tableau.com/current/public/desktop/en-us/datasource_mfr_when_to_use.htm).
- _Shared tables_ are downstream tables with multiple incoming relationships. These tables contain fields that can stitch together unrelated fields during analysis in a viz. Date and Location are examples of commonly shared tables.

## Build the model

Building a multi-fact relationship data model is essentially the same as creating any other data source that uses relationships, but with two additional pieces: additional base tables and multiple incoming relationships to shared tables.

1. [Connect to your data](https://help.tableau.com/current/pro/desktop/en-us/basicconnectoverview.htm). You can use [multiple data connections](https://help.tableau.com/current/pro/desktop/en-us/datasource_plan.htm#tableau-data-sources) if your tables aren't all in the same database.
2. Drag a table to the canvas to create the first base table.
3. Drag another table from the left pane to the New Base Table drop area.
    
    ![the data modeling canvas with an existing base table and a drop area for New Base Table](/tableau/current/en-us/public/desktop/en-us/Img/mfr_new_base_table.png)
    
    Tableau shows a warning that you're building a data model with multiple base tables. We recommend that you only set up a multiple base table model if your data needs it. Otherwise, use a single base table model to avoid the complexities that come with a multiple base table model.
    
    ![a data model with two base tables, one with a warning for Multiple base tables](/tableau/current/en-us/public/desktop/en-us/Img/mfr_multi_base_table_warning.png)
4. Drag another field to the canvas and relate it to one of the base tables. [Configure each relationship if necessary](https://help.tableau.com/current/pro/desktop/en-us/relate_tables.htm#create-and-define-relationships).
    
    ![a downstream table being added to the data model](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_downstream.png)
5. Hover over the not-yet-related base table to bring up a plus sign (affectionately known as a "meatball").
    
    ![the Clubs base table with a cursor over it and the plus sign "meatball" showing](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_meatball_base.png)
6. Drag the plus sign icon to the shared table to create a new incoming relationship (also known as a "noodle").
    
    ![a meatball dragging a new noodle to an existing downstream table](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_meatball.png)
7. _Optional:_ Continue adding downstream tables and base tables. Click and drag the plus sign icon to build shared tables as needed.

**Note**: Rather than starting with the base tables, you can also build a single base table model first and add more base tables later.

## Explore the model

A data model with multiple base tables is built with relationships, but not all tables are related to each other to the same degree. Each base table defines a _tree_, which contains every table related to that base table, either directly related or downstream from a related table. Shared tables exist in multiple trees. For more information about degrees of relatedness, see [About Multi-fact Relationship Data Models](https://help.tableau.com/current/public/desktop/en-us/datasource_mfr_multiple_base_tables.htm).

When you view a model with multiple base tables, there are various options for exploring and managing the data model. These options are especially useful when a data model is complex.

![a data model with four base tables and multiple shared tables as well as unshared downstream tables](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_complex_model.png)

An example of a complex data model with four base tables, multiple shared tables, and downstream tables. The downstream tables are both shared and unshared between the base tables.

2024.2 introduced some new layout details for the data model. In a multi-fact relationship data model, relationships bundle together to help track how many incoming relationships a table has. Shared tables (and downstream shared tables) have a bolder outline than tables that aren't shared.

### Terminology

Tables in a multiple base table data model have specific roles. Base tables and shared tables are the only tables that must exist in a multi-fact relationship data model. (Without more than one base table, it's not a multi-fact relationship data model. Without a shared table connecting the base tables, it's not a valid data model.)

Because of the often complex nature of these models, it's useful to have a shared terminology:

- _Base tables_ are on the far left and have no incoming relationships.
    - In the example, Inventory, Marketing, Sales, and Support are base tables.
- _Sub-base tables_ are between a base table and a shared table.
    - In the example, Parts is a sub-base table.
- _Shared tables_ have more than one incoming relationship.
    - In the example, Products, Dates, Customer, and Supplier are shared tables.
- _Downstream shared tables_ have exactly one incoming relationship and have a shared table somewhere upstream of them.
    - In the example, Subcategory and Category are downstream shared tables.
- _Downstream unshared tables_ have exactly one incoming relationship and have no shared tables upstream of them.
    - In the example, there are no downstream unshared tables.

![A data model laying out the terms base table, sub-base table, downstream unshared table, shared table, and downstream shared table.](/tableau/current/en-us/public/desktop/en-us/Img/mfr_terminology.png)

Test your understanding: identify the types of tables in the example data source

![a data model with four base tables and multiple shared tables as well as unshared downstream tables](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_complex_model.png)

- **Base tables**: Inventory, Marketing, Sales, and Support
- **Sub-base table:** Parts
- **Shared tables:** Products, Dates, Customer, and Supplier
- **Downstream shared tables:** Subcategory and Category
- **Downstream unshared tables:** none

### Identify a relationship tree

Hover over a table to highlight the tables it's related to. Tableau emphasizes the tree for that table and deemphasizes unrelated tables.

![the complex model, with one base table's tree highlighted and the other tables dimmed](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_highlightedtree.png)

The Marketing base table tree consists of two shared tables, Dates and Products, and downstream shared tables Subcategory and category.

### View relationship details

Hover over a relationship or bundle of relationships to see the details in a tooltip.

![A triple noodle bundle, with a tooltip that has a row for each relationship's details](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_noodle_bundle.png)

The incoming relationships to the Products table include three individual relationships to the Inventory, Marketing, and Sales base tables.

### Select a relationship

When a relationship is selected, it's's highlighted in blue in the canvas and its details appear in the Table Details pane. The Table Details pane is where you can [inspect or modify the relationship clause](https://help.tableau.com/current/pro/desktop/en-us/relate_tables.htm#create-a-relationship).

There are multiple ways to select a relationship:

- Click a relationship line (noodle) in the canvas. Every relationship has a clickable zone that selects just that noodle.
- Right-click or control-click a table in the canvas to open its menu. Select the Select Relationship option and choose which table's relationship you want.
- Click a bundle of relationships in the canvas to bring up a persistent tooltip (hovering over a bundle brings up the tooltip, click to make it persist). Then select a row in the tooltip details to highlight that relationship in the model.
- Open the menu in the toolbar of the Table Details pane and select the desired relationship. You can also use this menu to select a specific table to see its preview in the pane.
    
    ![the menu in the Table Details pane](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_table_details_menu.png)

### Swap with base table

Intermediate tables in a relationship between a base table and shared tables give you the option to swap the downstream table with the base table. This is purely a visual change to aid with conceptual understanding and doesn't change the structure of the data model.

Right-click or control-click a downstream table and select Swap with base table (table name). The swap option is also only present on the downstream table and not the base table.

The swap option isn't available for tables which would alter the data model if swapped, such as shared tables or downstream shared tables. Only downstream unshared tables or sub-base tables can be swapped with base tables.

#### _Example_

In this example, the **Parlor Info** and the **Ice Cream Sales** tables can be swapped without changing the data model's fundamental structure. No other tables can be swapped.

- Ice Cream Sales is related to both Parlor Info and the shared Date table.
- Parlor Info is related to both Ice Cream Sales and the shared Location table.
- Weather is related to both the shared tables of Date and Location.

These two models are conceptually equivalent:

![two versions of equivalent data models where a base table and its unshared downstream table are switched](/tableau/current/en-us/public/desktop/en-us/Img/mfr_swapbase_icecream.png)

### Collapse a base table

You can also collapse a relationship path, or tree, to just its base table to simplify the view of the data model temporarily.

Click the Collapse ![](/tableau/current/en-us/public/desktop/en-us/Img/mfr_icon_collapse.png) or Expand ![](/tableau/current/en-us/public/desktop/en-us/Img/mfr_icon_expand.png) buttons on a base table to collapse or expand its entire tree. Alternatively, right-click or ctrl-click on a downstream table and select Collapse this path or Collapse other paths. This option isn't available on shared tables or tables downstream of shared tables.

Collapsing a tree to its base table is purely visual and won't trigger the Unrelated Tables alert. A collapsed path is indicated by a base table with a stacked table and an Expand button. Collapsing affects all tables and relationships that are relevant only to that tree, so tables that are shared with an uncollapsed path aren't hidden.

Use the Expand ![](/tableau/current/en-us/public/desktop/en-us/Img/mfr_icon_expand.png) button to re-open the base table and everything in the tree.

![the support base table's tree being collapsed and expanded](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_collapsetree_gif.gif)

## Troubleshooting

### Create a single data source

All tables must be related to the entire data source in some way. If there are any tables that aren't related to the overall data model, an alert appears. The alert remains until no tables or trees are fully separate from the rest of the data model. When the alert is active, the data source can't be published and you can't use the data source in an analysis.

You can open the alert and set Visually Separate Unrelated Tables to identify which tables triggered the alert. This option is useful when you have a complex model and need to identify which table or tables aren't yet related to the rest of the data model.

#### _Example_

In the steps under [Build a model](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_build.htm#Build), an alert appears in Step 4 before a relationship is added to connect the second base table.

![An unrelated table alert message](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_unrelated_alert.png)

Setting Visually Separate Unrelated Tables to On moves the table **Clubs** underneath the Unrelated Tables line. Relating **Clubs** to **Students** resolves the alert.

![A data model with an unrelated table below a dotted red line labled Unrelated Tables](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_visuallyseparate.png)

#### Resolve a cycle

Even if some tables aren't directly related to each other, the entire data model must be a cohesive whole. In this example, each base table defines a tree but there's no shared table connecting them. This isn't a valid model for analysis.

![A data model with two base tables whose distinct trees don't overlap](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_unrelated1.png)

The two groups of related tables need to be combined via a shared table...

![The same data model, now connectted with a shared table](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_unrelated2.png)

...or the data model needs to be created as two separate data sources.

![The same data model, broken into two data sources](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_unrelated3.png)

### Data model restrictions

Some relationship paths between tables are not supported in a multi-base table model. If you're unable to drop the meatball when you attempt to create a second incoming relationship on a table, make sure the structure you're trying to create is supported in Tableau. Examples of unsupported models include:

#### Cycles

Cycles—where there's more than one relationship path from an upstream table to the same downstream table—are not supported. This unsupported structure is sometimes called a bowtie. To model this kind of relationship between tables in Tableau, use multiple base tables instead of a bowtie by converting the downstream table to another base table.

![a diagram of a bowtie and another diagram with the downstream table changed to an additional base table](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_bowtie_tableauified.png)

The data model must be a _directed acyclical graph_. This means every incoming relationship to a table must be traceable upstream to a different base table.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 34%;">
                    <col style="width: 33%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Not supported</b>. Table X has two incoming relationships that are both from tables downstream from Base Table A</td>
                            <td><b>Supported</b>. Tables S and T both have multiple incoming relationships, but each one is from a different base table. </td>
                            <td><b>Supported</b>. Although it may visually look like there's a cycle, the incoming relationships for both Table S and Table T can be traced back to different base tables. </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_build_cycle1.png" alt="unsupported data model due to a cycle">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_build_cycle2.png" alt="supported data model with a bowtie converted to a second base table">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_build_cycle3.png" alt="a supported data model with incoming relationships to shared tables tracable to different base tables">
                            </td>
                        </tr>
                    </tbody>
                </table>

#### Nested shared tables

Nested shared tables are not supported. Any tables downstream from a shared table (a table with multiple incoming relationships) can only have one incoming relationship.

![unsupported model with a nested shared table](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_nestedshared.png)

Not supported. Table T is downstream from a shared table and can't receive an additional incoming relationship.