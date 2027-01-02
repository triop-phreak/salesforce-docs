---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07f770ab571ef6e85c09afcca1375bd79791022d8fe4ae6d08e66da9482e8c07
title: Plan the Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/datasource_plan.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/datasource_plan.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e9bb3e50ccad9eb143f2faf7343acb8b4fbfe13a6cb5a87e11eacc6cc49a04a
description: Plan a data source and choose how to combine data using relationships, joins, blends, or unions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Plan the Data Source

At the center of Tableau is your data. How successful you are with exploring data, answering questions, and building visualizations for yourself or others to consume all depend on the underlying data.

If your goal is quick exploration or ad-hoc analysis, you might be able to hop in, connect to data, drag and drop a bit to build some vizzes, and hop out with the information you need. But if your goal is to create an analysis or data source for regular use, it's best to think through and plan your data source.

## Tableau data sources

A Tableau data source is the link between your source data and Tableau. It's essentially the sum of your data (either as a live connection or an extract), the connection information, the names of tables or sheets containing data, and the semantics on top of data. Those semantics include things like how the data is combined, calculations, renamed fields, and default formatting.

A Tableau _data source_ may contain multiple _data connections_ to different databases or files. Connection information includes where the data is located (such as a file path or a network location) and details on how to connect to your data (such as database log in information).

**Note**: The terms _data source_ and _data connection_ have been used indiscriminately in the past and may lack clear distinction in many materials.  
  
It's also important to bear in mind the difference between the Tableau data source (Tableau's access to your data and all the customizations that may be involved) and the source data itself (such as a database or Excel spreadsheet). Planning a data source in the sense of designing a database isn't the scope of this topic.

Tableau data sources can remain embedded in the workbook where they were originally created, or they can be published separately. Published Data Sources allow for centralization and scaling of curated data sources. See [Best Practices for Published Data Sources](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources_about.htm) for more information.

## Combine Data

If you have a single table data source, you can [connect to your data](https://help.tableau.com/current/pro/desktop/en-us/basicconnectoverview.htm), drag the table to the canvas, and start building your view. But if your data is spread across multiple tables—or across multiple databases—you'll need to combine it. Combining data happens on the Data Source Page.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>Single database</td>
                            <td>Multiple databases</td>
                        </tr>
                        <tr>
                            <td>
                                <ol>
                                    <li value="1">Connect to your data.
This creates a data source. </li>
                                    <li value="2">Drag a table or sheet of data to the canvas. 
</li>
                                    <li value="3">Drag a second table or sheet to the canvas. Either a noodle will form, indicating an automatic relationship has formed, or the Edit Relationship dialog will open, prompting you to tell Tableau which field those tables relate the two tables. 
</li>
                                    <li value="4">Continue adding tables.
</li>
                                </ol>
                            </td>
                            <td>
                                <ol>
                                    <li value="1">Connect to your data.
This creates a data source. </li>
                                    <li value="2">Drag a table or sheet of data to the canvas. 
</li>
                                    <li value="3">After bringing out the first table of data, click the <b>Add</b> link to the right of the Connections heading in the Left pane. </li>
                                    <li value="4">Switch between data connections in the Left pane, then drag out the desired table  to the canvas. Either a noodle will form, indicating an automatic relationship has formed, or the Edit Relationship dialog will open, prompting you to tell Tableau which field those tables relate the two tables. 
</li>
                                    <li value="5">Continue adding tables, switching between data connections as relevant. 
</li>
                                </ol>
                            </td>
                        </tr>
                    </tbody>
                </table>

**Note**: In order to relate tables across different databases, they must be added as **data connections** within the same data source, not a new **data source**. Data connections are added from the Add link in the Left pane. New data sources can be created from the Data menu, or the drop down menu from the icon next to the Data Source's name, as seen in this image:  
  
![A dropdown menu offering the option to add a new data source.](/tableau/current/en-us/pro/desktop/en-us/Img/datasource_plan_connection_vs_source.png)

### Methods of combining data

Relationships are the default way to combine data in Tableau. Relationships are a dynamic, flexible way to combine data from multiple tables for analysis. If necessary, tables can also be joined or unioned. Data sources can also be blended. Let's take a look the options for how data can be combined in Tableau and some of the situations when each method is useful.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Relationships</td>
                            <td>
                        Establish the potential for joins between two tables based on related fields. Doesn't merge data together to create a new, fixed table. During analysis, queries the relevant tables automatically using the contextually-appropriate joins to generate a custom table of data for that analysis. 

                        <p>Maintains the appropriate level of detail, doesn't lose data, keeps appropriate aggregations, and handles nulls. </p><p>Can be used across multiple published data sources. 
</p></td>
                        </tr>
                        <tr>
                            <td>Joins</td>
                            <td>
                        
Merge two tables of data based on a join clause and join type to form a new, fixed table of data. Often used to add new columns of data across the same basic row structure.
                        <p>May cause data loss with some join types if fields aren't present in all tables. May cause data duplication if tables are at different levels of detail. 

</p></td>
                        </tr>
                        <tr>
                            <td>Unions</td>
                            <td>Merge two or more tables of data to form a new, fixed table of data. Used to append (add new rows of) data across the same basic column structure. 
</td>
                        </tr>
                        <tr>
                            <td>Blends</td>
                            <td>Data remains separate. Tableau queries the data sources independently and visualizes the results together in the view, based on the linking fields established for that sheet. Mimics the behavior of a left join and may filter data from secondary data sources. </td>
                        </tr>
                    </tbody>
                </table>

**Note**: It's also possible to combine data with [Custom SQL](https://help.tableau.com/current/pro/desktop/en-us/customsql.htm). Most of the time, it's best to combine data directly in the canvas or with data blending. This allows Tableau the greatest flexibility for optimization. However, in certain scenarios, there may be reasons to use Custom SQL. Keep in mind doing so can have performance implications because Tableau is forced to execute the Custom SQL statement as written.

### Relationships

Relating is a method for working with data from multiple tables based on shared fields—columns—between those tables. A relationship informs Tableau how rows can be connected across tables. Tableau holds that information but doesn't immediately bring the rows together as happens with a hard-coded join. Instead, when a visualization is created, the fields involved in the analysis are traced back through the relationship and the appropriate joins are created to return the correct data.

Because the data is never forced into a single table outside the context of a visualization, relationships are useful when the data is at different levels of detail, or granularity. For example, if you need to work with data about daily rainfall in one table but hourly temperatures in another.

For more information about how to combine tables using relationships, see [Relate Your Data](https://help.tableau.com/current/pro/desktop/en-us/relate_tables.htm)

For more information about how to combine tables using relationships, see [Relate Your Data](https://help.tableau.com/current/pro/desktop/en-us/relate_tables.htm) and these Tableau blog posts:

- [Relationships, Part 1: Introducing New Data Modeling in Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relationships, Part 2: Tips and Tricks](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationships, Part 3: Asking Questions Across Multiple Related Tables](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Note**: In Tableau version 2024.2 and later, the Tableau data model supports multi-fact analysis and shared dimensions through multi-fact relationships. For more information, see [About Multi-fact Relationship Data Models](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_multiple_base_tables.htm), [When to Use a Multi-fact Relationship Model](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_when_to_use.htm), and [Build a Multi-fact Relationship Data Model](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_build.htm).

### Join

Joining is a method for combining tables related by common fields. The result of combining data using a join is a table that extends horizontally by adding columns of data.

![Light an dark purple bars illustrate combining data using a join.](/tableau/current/en-us/pro/desktop/en-us/Img/visual_join.png)

For more information about how to join data in Tableau, see [Join Your Data](https://help.tableau.com/current/pro/desktop/en-us/joining_tables.htm).

### Data blending

When you use data blending, you combine data in what is called a primary data source with common fields from one or more secondary data sources.

Data blending is useful when:

- you need to change how the data source is configured on a sheet-by-sheet basis
- you want to combine databases that don't allow relationships or joins such as cube data sources.

The result of combining data using data blending is a virtual table that extends horizontally by adding columns of data. The data from each data source will be aggregated to a common level before appearing together in the visualization.

![Purple and blue bars illustrate combining data using data blending.](/tableau/current/en-us/pro/desktop/en-us/Img/visual_blend.png)

For more information about how data blending works and how to blend your data in Tableau, see [Blend Your Data](https://help.tableau.com/current/pro/desktop/en-us/multiple_connections.htm).

### Union

Unioning is a method for appending values (rows) to tables. You can union tables if they have the same columns. The result of combining data using a union is a virtual table that has the same columns but extends vertically by adding rows of data.

![Light an dark purple bars illustrate combining data using a union.](/tableau/current/en-us/pro/desktop/en-us/Img/visual_union.png)

You can union tables in one of two ways: manually or using wildcard search. For more information about how to union data using one of these methods in Tableau, see [Union Your Data](https://help.tableau.com/current/pro/desktop/en-us/union.htm).

## Considerations for a Tableau data source

Before anything else, make sure you're clear on the purpose of the data source. A catch-all data source for a wide variety of users with broad questions is made differently than a niche data source optimized for performance. It's important to know your goal from the outset.

With that goal in mind, there are several items to consider and plan before you build a data source in Tableau:

- Location and access
- Shape and cleanliness
- The data model and combining data
- Semantics and customization
- Scalability, security, and discoverability
- Performance and freshness

#### Location and access

The location of your data can be as simple as an Excel file or a Google sheet, or as complex as multiple databases using various technologies. Access can also involve specific drivers or connectors for a database or login information for a database server.

**Questions to consider:**

- Do the correct Tableau users have access and permissions to the data and to Tableau?
- What user account should be used to log into the database?
- Will user filtering or [row level security](https://help.tableau.com/current/server/en-us/rls_bestpractices.htm) be needed?
- Is the source data on premises or in the cloud?
    - This may have [implications if the data is published to Tableau Cloud](https://help.tableau.com/current/online/en-us/to_publish.htm#tableau-online-data-connection-support).
- Are there [Use Tableau-Supplied Connectors](https://help.tableau.com/current/pro/desktop/en-us/exampleconnections_overview.htm)?
- Are there any limitations for that database (does it support all the functionality you hope to use)?

#### Shape and cleanliness

Your organization may already have well-structured data that you can connect to or ETL processes you can use. Alternatively, you may need to use Tableau Prep Builder to perform cleaning and shaping operations to get your data into a useful format.

**Questions to consider:**

- Is the data well-structured for use with Tableau?
- Should [Tableau Prep Builder](https://help.tableau.com/current/prep/en-us/prep_clean.htm) and Tableau Prep Conductor be used to clean and [automate](https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm) data prep flows?
- What calculations or manipulations are best done natively in Tableau?
- Is any of this data unnecessary? Is any data missing?

#### The data model and combining data

Tableau needs to know how to query the data, which is conveyed by [The Tableau Data Model](https://help.tableau.com/current/pro/desktop/en-us/datasource_datamodel.htm). If the data comes from multiple tables, the data needs to be combined. Methods for combining data include relationships, joins, unions, and blends.

**Questions to consider:**

- Is the data spread across multiple systems?
- What is the best way to combine each table of data?

#### Metadata and customization

Data is often stored in a way that isn't easy for a person to use comfortably. For example, default field names can be unwieldy, definitions of abbreviations or codes may be missing, or common calculations may not be present in the underlying data. Creating a semantic layer with those pieces of information can make the data much easier to understand and use.

**Questions to consider:**

- What calculations should be added?
- Are the table and field names understandable?
- Are the default settings for the fields useful or should they be customized?
- Are there any adjustments that should be made to support [Tableau Catalog](https://help.tableau.com/current/pro/desktop/en-us/qs_content_page.htm#add-or-edit-descriptions)?  
    _Note that Explain Data doesn't support multi-table data sources at this time._

#### Scalability, security, and discoverability

A data source may remain in the workbook where it was created—[an embedded data source](https://help.tableau.com/current/server/en-us/permissions.htm#data-access-for-published-tableau-data-sources)—or it can published to Tableau Server or Tableau Cloud as a content asset of its own. This centralization of published data sources has the added benefit of security and scaling, allowing multiple users to access a consistent data source. Published data sources can also take advantage of [Tableau Catalog](https://help.tableau.com/current/server/en-us/dm_catalog_overview.htm) and recommendations and provide a single source of truth for an organization.

**Questions to consider:**

- Should the data source stay embedded in the workbook?

_(The following questions assume the data source is published)_

- Where will the data source be published?
- Who will own the data source?
- What [authentication](https://help.tableau.com/current/pro/desktop/en-us/publishing_sharing_authentication.htm) and [permissions](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_permissions_add.htm) should it have?
- Will it be [certified](https://help.tableau.com/current/server/en-us/datasource_certified.htm)?

#### Performance and freshness

In addition, Tableau data sources can be live connections to the source data or the data can be copied out as a refreshable extract. Extracts can boost the analysis performance or prevent resource drains against database systems.

**Questions to consider:**

- Should the data connection be live or an [extract](https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm)?
- If extracted, will there be a refresh schedule? ([Tableau Server](https://help.tableau.com/current/server/en-us/data_fresh_section.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-us/to_keep_data_fresh.htm))
- If published to Tableau Cloud, will [Tableau Bridge](https://help.tableau.com/current/online/en-us/qs_refresh_local_data.htm) need to be used?

### Build quality data sources

There's a lot that goes into a well-designed and performant data source. You don't have to publish your first attempt, though. Like creating a good visualization, building a data source can be an ongoing process. Try your hand at combining the data you think you need and then see if you can build the viz you want. You can always go back and write a new calculation or bring in another table of data. Do some user testing and ask a colleague if they can figure out your field names.

Of course, it's best to publish only data sources you're confident in and only certify ones that have passed quality assurance. By the time your data source is in front of users, they should be able to trust it.

## Other articles in this section