---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c32ed00009950ce14ff109a9bd3c9b8251c62e0a9eec37be3076d92833e3ea20
title: Understanding Salesforce and Data Cloud Terms
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/tableau-next/tableau_next_sf_datacloud_terms.md
canonical_url: https://help.tableau.com/current/tableau-next/en-us/tableau_next_sf_datacloud_terms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dece2b40d63c5be698dba9f08ef78dfee78934f91b1fbefc98e8a3495454ac6f
description: Understand Salesforce and Data 360 terms for Tableau Next.
products:
  - Tableau Next
---
[Skip to main content](#main-content)

# Understanding Salesforce and Data Cloud Terms

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

As [Tableau Next and Tableau](https://help.tableau.com/current/online/en-us/tableau_next_tableau_product_overview.htm) continue to build stronger integrations, we're adding the ability to do analysis where you want regardless of where your data lives. This means Tableau and Data 360 terminology and philosophies are beginning to touch more. Users who are familiar with one ecosystem may find the other ecosystem confusing or alien, but at the end of the day it's all data.

This topic is intended to help orient users regardless of which system they're used to or find themselves working in.

## Essential data terms and concepts

There are plenty of words to describe data. In the most generic sense, a **data set** is the collection of data you're working with.

- A **database** is the technology platform that actually holds the data, such as Amazon Redshift, Firebird, Google Sheets, or Oracle.
- Data is often stored as a **table** of data. In a database, there may be multiple tables or views. In Excel or Google Sheets, each sheet tab is a table. In a csv file, the entire file is the table.
- If the data you need is spread across multiple tables, they need to be connected in a **data model**. A data model is the abstract representation of how tables are connected to each other (the data objects and how they relate).

## Data in Salesforce

In Data 360, data is broken down into different concepts.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 50%;">
                    </colgroup><thead>
                        <tr>
                            <th>Data Type</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&amp;type=5" target="_blank">Data stream</a></strong>
                            </td>
                            <td>
                                <p>The connection information, such as original source (S3, Amazon, Google BigQuery, etc), as well as which fields are brought in, which field is the primary key, how often the data is refreshed, etc.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;type=5" target="_blank">Data lake object (DLO)</a></strong>
                            </td>
                            <td>
                                <p>Data ingested into Data 360 or referenced from an external system such as Snowflake gets stored in a DLO. The data stored in a DLO is cleansed, transformed, and prepped for computation and analysis. </p>
                                <p>Each table of data is its own DLO.</p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&amp;type=5" target="_blank">Data model object (DMO)</a></strong>
                            </td>
                            <td>
                                <p>A Data 360 object that describes the structure and schema of data stored in one or more data lake objects. A DMO is a table of data, but it might come from one or more DLOs. The DMO takes the DLO data and maps it into a reliable format. Identity resolution rulesets and other templatized formatting is applied in the DMO. There are standard and custom DMOs.</p>
                                <p>The <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&amp;type=5" target="_blank">data mapping</a> from a DLO to a DMO and the templatized nature of most DMOs is the harmonization power of Data 360. </p>
                            </td>
                        </tr>
                        <tr>
                            <td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&amp;type=5" target="_blank">Calculated insight object (CIO)</a></strong>
                            </td>
                            <td>A data model object created after a calculated insight is processed. Calculated insights help build cube-style metrics with measures and dimensions on Data 360 data. You can connect to an existing CIO in Data 360 and add it as a data asset in your workspace.</td>
                        </tr>
                        <tr>
                            <td><strong>Comma-separated value (CSV)</strong>
                            </td>
                            <td>
                                <p>A text file that stores data in a table-like format. CSV files are commonly used to move data between applications and programs.</p>
                                <p><i>For <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></i>: A CSV file can be brought into a <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> workspace and the data uploaded and stored in Data 360 as a DLO.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### An aside on Salesforce Data Objects for the Tableau audience

The data stream is the connection information.

The DLO is the raw dump of data from the data stream. Each DLO is a single table.

A DMO has no direct analog in Tableau. A DMO can be mapped from multiple DLOs (similar to a "view" in a database) and each DMO is a single table.

A CIO has no analog in Tableau where calculations are simply fields in the data source like any other.

## Data in Tableau

A Tableau [Data Source](https://help.tableau.com/current/pro/desktop/en-us/publish_datasources_about.htm) consists of database connection information, the data model, info about how to access the data (access credentials, etc) or refresh it, semantic information, and possibly even the data itself. The two main UI elements for creating and editing a data source are the data source tab and the Data pane.

**Data source tab:** The data source tab is where the data connections are established to the underlying database or files and the data model is built by combining tables from one or more databases into a single data source using [relationships, joins, and unions](https://help.tableau.com/current/pro/desktop/en-us/datasource_plan.htm#methods-of-combining-data). If the data is left in its original database, it's a live connection. A copy of the data can also be brought into Tableau itself as an extract that can be refreshed if desired.

**Data Pane:** The Data pane is where semantic information is captured, including field names, member aliases, hierarchies, groups, sets, calculations, default aggregations and colors, and field descriptions.

**Data source:** Together, the modifications made in the data source tab and the Data pane form the _data source_. A data source can be a published asset, a file, or contained within the workbook it was created in.

- A published data source (PDS) is a standalone asset on Tableau Cloud or Tableau Server.
- Locally, you can also have file-based versions of a Tableau data source:
    - `.tds` is the file extension for a Tableau Data Source, which contains the non-data information (connection and semantics alone).
    - `.tdsx` is the file extension for a packaged Tableau Data Source, which contains the non-data information as well as the data itself.
    - `.hyper` is the file extension for an extract (previously `.tde`), which contains a copy of the data (the data itself).

**Note**: A published data source is the closest equivalent Tableau has to a semantic layer or semantic model.

### An aside on Tableau data for the Salesforce audience

Tableau works with data from a wide variety of databases and technologies, both local and cloud-based. Because data isn't coming from a Salesforce cloud with all the specific data objects that implies, there's a lot of flexibility in how to model and format data and no real concept of templatized data formats.

Standardization and semantic models are mostly captured with published data sources (PDS).

![](/tableau/current/en-us/tableau-next/en-us/Img/tab_next_data_flow_500x708.png)

## Essentials of data semantics

- **Data** is the raw facts (numbers and observations and measurements).
- **Information** is the interpretation of that data or the knowledge that comes from processing and understanding the data.
- **Semantics** is the stepping stone between the underlying data and the information that comes out of it.

The term comes from the linguistic concept of semantics vs syntax. Syntax is how you say something, semantics is what it means. That concept of _semantics is what it means_ carries through to semantics in the context of data. Semantics includes things like how tables are combined in the data model, information about the fields or columns of data and how they might interact with each other, additional information such as default aggregation, and calculations performed on top of the raw data.

A data set might have all the information you need, but [if you can't figure out how to get meaning out of it, it's useless](https://help.tableau.com/current/pro/desktop/en-us/find_good_datasets.htm#4-a-good-data-set-has-metadata-or-a-data-dictionary). It needs semantics to be useful.

The business use case can't be separated from the details of semantics. Semantics is the description of the data or its business context. Semantics can be broken down into categories such as data modeling; field metadata and descriptions; default aggregations; hierarchies, groups, and sets; and calculations.

Some examples:

- **Data modeling**
    - How the tables of data could connect to each other. Should the four quarterly sales tables be unioned? Should the doctor table be directly related to the patients table, or should they both be related to the appointments table?
- **Field metadata** (field name, data type, member aliases)
    - Is _Name_ the name of an account or a contact?
    - Is _Discount_ a boolean field for whether or not a discount is applied, a string field of the discount type, or a discrete measure of the discount amount?
- **Field descriptions**
    - Such as a comment that _APR_ for this data set is Adjusted Pitching Runs, not Annual Percent Return, and it's calculated as `APR = L * IP - R / pf(P)` where L: Average number of runs per inning pitched in the league, IP: Innings Pitched, R: Runs Allowed, pf(P): park factor for the player's home park P.
- **Default aggregations**
    - Should Listings be aggregated as a COUNT (counting every instance) or COUNTD (counting only unique values)?
    - Should the default aggregation of a measure be SUM or AVG?
- **Hierarchies, sets, groups**
    - In a collection of departments at a university, the engineering department may be its own college, where the departments of history, literature, philosophy, and political science may all form the college of Liberal Arts.
- **Calculations**
    - Fields that are derived from fields that exist natively in the data but need to be manipulated or combined, such as defining a stale support case as one that's been open for 10 days for a standard account but only 2 days for a premium account.

## Semantics in Tableau and Tableau Semantics

Without a reusable semantic layer, data models, semantic definitions, and calculated fields may be made as one-offs over and over, introducing inefficiencies and the potential for error or misalignment.

### Semantics in Tableau

Semantics isn't anything new to the Tableau audience. It's just been part of the data source—especially a published data source (PDS). The published data source is where you control the semantic definitions of your data.

Because of Tableau's philosophy of the [cycle of visual analytics](https://help.tableau.com/current/blueprint/en-us/bp_cycle_of_visual_analysis.htm), semantics historically hasn't been abstracted out into a distinct layer. The authoring environment is the place where the data model (the data source tab) and semantics (the Data pane) are developed together.

### Tableau Semantics

[Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5) takes the approach of separating semantics into a distinct layer from analysis so that semantic models can be built once and used across a variety of analyses or even products. Tableau Semantics fits into the Data 360 and Tableau Next environments as the step between data and analysis. The unit of the semantic layer is a _semantic model_. The semantic model contains both the data model and semantic definitions for the data. In Tableau Semantics, the Semantic Model Builder is the UI for creating a semantic model. These semantic models can be built in Data 360 or Tableau Next.

## Interoperability

With the [Tableau Semantics connector](https://help.tableau.com/current/pro/desktop/en-us/examples_tableau_semantics.htm) for Tableau, you can do analysis in Tableau using a semantic model from Tableau Next. Or, by creating a [semantic model from a published data source (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5), you can do analysis in Tableau Next using a data source from Tableau.