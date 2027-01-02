---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e95d06fa3baf7dd6e84a5edbb9caed9d5fe3dfd5c6f2a16591f48c207774c2f4
title: Composable Data Sources
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/datasource_extend_compose.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/datasource_extend_compose.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 155d8beb19f8ba9182330c7e5bf37e4a516d21b14577050484e1237c96f348aa
description: Compose and extend published data sources to combine and republish them without altering originals.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Skip to main content](#main-content)

# Composable Data Sources

As of Tableau 2026.2, you can compose published data sources (PDS) and extend and publish a published data source.

- **Compose published data sources**: Relate multiple published data sources in your data model and use the combined result as a new, publishable data source, leaving the original data sources intact.
- **Publish an extended published data source**: Connect to a published data source, override semantic definitions (such as renaming fields or creating new calculations), then publish the modified version as a new data source.

## Bookshop example

Consider two existing PDSes, (1) _Bookshop Sales_ and (2) _Book, Edition and Publisher_. Imagine each bookseller has their own sales data source _Bookshop Sales_ and the _Book, Edition and Publisher_ data source is centrally maintained by the warehouse.

If you’re a local bookseller, you can connect to both your store’s _Bookshop Sales_ and the warehouse’s _Book, Edition and Publisher_. On the Data Source tab, the UI puts containers around each individual data source for clarity. You can build a relationship across the data sources to create the new, composed data source _Detailed Sales_.

![a data model named Detailed Sales with two PDSes connected by a relationship noodle](/tableau/current/en-gb/pro/desktop/en-gb/Img/pds_detailedsales.png)

If you open a worksheet and change the semantics in the Data pane, you’re **extending** the _Detailed Sales_ data source. For example, you could create a calculated field for **Sale Price** with the formula `[Price]*(1-[Discount])`. **Price** lives in the Edition table of _Book, Edition and Publisher_ and **Discount** lives in the Sales union of _Bookshop Sales_.

To share your new data source with others at your store, you can publish your work as an extended, composed data source of its own.

## Publish an extended published data source

In Tableau 2026.2 and later, you can publish your semantic overrides on a PDS rather than keeping those modifications in a workbook as a local data source.

1. Connect to a published data source.
2. Make your modifications, such as adding calculations, making sets or changing field names and properties. In the context of extending data sources, these are called **overrides**.
3. Publish your version of the data source, using a unique and descriptive name.

## Compose published data sources

In Tableau 2026.2 and later, multiple published data sources can be related to each other in a workbook or the scratchpad of a new published data source. Better still, the data model containing multiple PDSes can be published as a new published data source.

1. Connect to a published data source.
2. From the canvas on the Data Source tab, use the **Add Published Data Source** button to connect to additional published data sources.
    
    **Note**: Composability is only supported between published data sources. You can’t compose a local flat file directly to a published data source. Publish the flat file first then use it as a published data source.
3. Set up a relationship between tables across the data sources.
4. (Optional) Extend the data sources as desired, such as changing field names or creating calculations.
5. (Optional) Publish with a unique and descriptive name.

## Inheritance and data freshness

**Connection type**

When using a published data source in an extended or composed data source, think carefully about whether you want to connect live or take an extract.

In the previous example, if the warehouse added new titles to the _Book, Edition and Publisher_ data source, when those titles appear in your _Detailed Sales_ data source depends on the connection type.

- If you connected live, as the warehouse updates its data source, _Detailed Sales_ reflects the new data each time it’s reloaded or refreshed.
- If you took an extract, _Detailed Sales_ contains an extract of _Book, Edition and Publisher_, not a new extract of its underlying data source. When looking for the new titles in _Detailed Sales_, consider when _Book, Edition and Publisher_ gets refreshed.

**Overrides**

When you extend a data source, you’re layering changes onto the underlying PDS, not changing the source directly. If you override attributes of the underlying data source – such as renaming a field – an update to the underlying data source doesn’t undo your changes.

At any time, you can open the menu for your local data source and review the overrides you made.

![the data source menu showing the review overrides option](/tableau/current/en-gb/pro/desktop/en-gb/Img/pds_reviewoverridesmenu.png)

The **Review Overrides** dialog gives a summary of what’s been added, changed or otherwise modified. You can select multiple overrides to reset with a single click.

![a sample review overrides dialog, showing added, changed and hidden overrides](/tableau/current/en-gb/pro/desktop/en-gb/Img/pds_reviewoverridesdialog.png)

In Tableau 2026.2, the Review Overrides dialog tracks:

- Renaming fields
- Creating calculations
- Creating groups
- Creating bins
- Combining fields
- Hiding fields

**Note**: The roadmap includes plans for additional overrides such as modifying field descriptions; changes between discrete/continuous and measure/dimension; data type; fiscal year start; and defaults for sort, colour and shape. These aren’t tracked in the overrides as of Tableau 2026.2, however.

## Terminology details

A **published data source (PDS)** is a data source published to Tableau Cloud or Tableau Server as a standalone asset. PDSes can be built on the web or published from Tableau Desktop. Published data sources can be both extended and composed. Extending refers to overriding (that is, adding or changing) semantic definitions. Composing involves combining multiple published data sources.

A local data source is the data source as it exists in a workbook. A local data source can be a flat file, a direct or virtual connection to a database, or a connection to a published data source. **Extending** happens inside the local data source. The new behaviour in Tableau 2026.2 is the ability to publish the extended data source rather than keeping the extensions locally in the workbook as a local data source.

A **composed data source** is a data source whose data model contains two or more published data sources. Prior to Tableau 2026.2, combining published data sources was only possible on a sheet-by-sheet basis with data blending – which could only be published as a workbook and not a PDS. In Tableau 2026.2 and later, you can relate published data sources to each other and publish the result as a new data source.

## Access to data sources

When working with extended or composed data sources, you must have access to all the data sources involved. There’s no partial access to a composed data source. That is, if a user doesn’t have permission to connect to the _Bookshop Sales_ data source from the previous example, that user is completely unable to access the _Detailed Sales_ composed data source.

## Dependency limits

Composed or extended data sources build on other published data sources, forming a chain of dependencies. To protect performance and reliability, Tableau limits how many published data sources a composed or extended data source can depend on and how deeply they can nest.

- **Total dependencies**: The number of published data sources in a data source’s upstream lineage (itself plus every PDS it builds on).
    
    - If the same published data source appears multiple times in the dependency chain of PDS’s, Tableau counts it once for each use. A data source that reuses the same upstream PDS in several places can reach the total dependencies limit even when the number of distinct PDS’s is smaller.
- **Nesting depth**: The length of the longest chain of nested sources. A data source that builds directly on one published data source has a depth of 1.

<table style="width: 100%;"><colgroup><col><col><col><col></colgroup><tbody><tr><td>Limit</td><td>Default</td><td>Error message</td><td>Checked when</td></tr><tr><td>Data sources per composed data source</td><td>500</td><td>Too many data sources in this composed data source.</td><td>You open or use a composed data source, including loading a workbook using the data source.</td></tr><tr><td>Total dependencies</td><td>100</td><td>Publishing a data source with more than 100 PDS dependencies isn’t supported.</td><td>You publish a composed data source.</td></tr><tr><td>Nesting depth</td><td>20</td><td>Publishing a data source with more than 20 nested layers isn’t supported.</td><td>You publish a composed data source.</td></tr></tbody></table>

It’s important to note that these dependency limits are engineering safeguards and most data sources will never reach them.

### Why publish limits are lower than overall limits

Keeping publish limits (100/20) lower than the overall limit (500) prevents errors if an upstream source adds its own dependencies later. This buffer helps keep your downstream sources keep working even when upstream complexities occur.

### Limitations on composed published data sources

**Extracts**

In Tableau 2026.2, only live composed data sources can be published as a standalone data source asset. However, you can publish a workbook containing an extracted, composed data source. The extract must be taken in Tableau Desktop as extracting composed data sources on the web is unavailable in this release. These extract limitations are on the roadmap to be lifted in future releases.

**Data connections**

Not all data connectors support composed data sources. Composed data sources are not available in cubes or connections using stored procedures. Additionally, as a prerequisite for supporting composable data sources, a connector must support cross-database joins, left joins and Level of Detail expressions (LODs).

Specific incompatible data connectors include:

- Firebird 3
- Google Analytics
- JSON (because JSON is only supported as a single table)
- Microsoft SQL Server Analysis Services
- Odata
- Oracle Essbase
- Salesforce
- SAP NetWeaver Business Warehouse (BW)
- Splunk
- Teradata OLAP Connector

**Cross-database joins in composed data sources**

In Tableau 2026.2, cross-database joins are used in composed data sources in all cases, even if the PDSes use the same connections and database credentials. Performance optimisations to avoid this behaviour in identical connections are on the roadmap for future releases.

**Embedded credentials**

In the first release of composable data sources (June and July 2026), embedded credentials aren’t retained for published data sources in composed data sources. Instead, users are prompted for the database username and password despite the underlying data source’s embedded credentials. This issue is resolved in Tableau Cloud 2026.2.5 and later, and in the Tableau Server and Tableau Desktop 2026.2.1 maintenance release and later.