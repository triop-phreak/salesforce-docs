---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e16d4da29dd72486c9fb403a77a2d3703885dd0cab851ab7a6a570b6ab32f9e
title: Use Data 360 Data in Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_using_customer_360_aud_data_in_tableau.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_using_customer_360_aud_data_in_tableau.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31263f782bd0f70024fd8df1b716a9fb12ef08fa63c9fae460c9eeecc6baf26d
description: Tableau enables metadata and data discovery of all objects in your Data 360 instance with Salesforce security mode.
products:
  - Data 360
release: "264"
---
# Use Data 360 Data in Tableau

Tableau enables metadata and data discovery of all objects in your Data 360 instance with Salesforce security mode.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

The Data 360 Tableau connector provides two modes for interacting between products: live and extract. You can select your mode in Tableau when setting up your connection by choosing the Live or Extract radio buttons available for selection after a table has been dragged into the “Need More data?” section. It’s suggested that you determine your desired connection and don’t change your mode after you have begun initial execution of your queries.

![Highlighted mode in Tableau for extract vs live](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/TableauUX1.png)

Live mode is the default, but each mode and we strongly recommend using a live connection when querying data from Tableau.

## Data 360 Objects in Tableau

All Data 360 objects are accessible in Tableau by querying the authorized tenant and exposing the objects to Tableau after authentication is complete. Data from Data 360 includes data model objects (DMO), data lake objects (DLO), and calculated insights (CIO). All end-user modeled data is suffixed with dlm. System-created data like calculated insights objects are suffixed with a cio. Match and merge tables are suffixed with \_\_dlm. Tables that include identity link in the name are exposed to Tableau.

To build Tableau visualizations from unified data, identity link files are required to be included in the mapping in Tableau. Drag your objects from the sidebar to the Tableau canvas to map them.

![Data Cloud data shown in the Tableau canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/TableauUX2.png)

In the above image, numerous tables are being joined to visualize several data points in Data 360, starting with the Unified Individual Table. In order to understand the Calculated Insights called purchase insights that were defined on the unified individual, it’s mapped to the unified individual table. However, Tableau must traverse the graph to get to a place where it can handle the relationships across all the tables. For cases where you have a unified individual and you want to map it to an individual, you must map the individual identity link, which is a system-created bridge table that comes from the match and merge process and maps the individual ids to the unified individual ids. After the individual table has been mapped, all tables that map to it can be mapped. In this case, contactpointaddress, deviceapplication, SalesOrder\_\_dlm, segment\_membership, and websiteengagement. These are all \_dlms that can be mapped to the individual\_\_dlm.

Finally, salesorderproduct can be mapped to SalesOrder\_\_dlm. These joins are all loosely defined as joins, not unions. However, Tableau doesn’t determine how the joins occur under the defined visualization. Tableau sends a query to Data 360 to get the data in a defined fashion relative to the mapped tables.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The Data 360 query engine supports consumer rights at query execution time. When dashboards are published, ensure that any changes made to your Data 360 data as a result of consumer rights requests, such as Right to be Forgotten or Restriction of Processing, are reflected in Tableau.

## Mapping Unified Individual Data Model Objects

Use a Tableau relationship when you define a relationship between a Unified Individual Data Model Object (DMO) and DMOs that represent performance and interaction data from Marketing Cloud Engagement or cases from Service Cloud. You must also map the individual identity link using Tableau join for every engagement entity as shown in the screenshots here. It makes sure your queries fetch data from all objects that are mapped to the Unified Individual. For more information, see [Tableau Relationships vs Joins](https://help.tableau.com/current/online/en-us/datasource_relationships_learnmorepage.htm).

![Join between Unified Individual DMO and engagement DMOs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_unified_individual_dmo_tableau_mapping1.png)

![Example join between Unified Individual DMO and Case DMOs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_unified_individual_dmo_tableau_mapping2.png)

![Example join between Unified Individual DMO and email DMOs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_unified_individual_dmo_tableau_mapping3.png)

![Example join between Case DMO and Unified Individual DMO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_unified_individual_dmo_tableau_mapping4.png)

![Example join between Email DMO and Unified Individual DMO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_unified_individual_dmo_tableau_mapping5.png)

## Downloading Tableau Data Source File

You can download already modeled relationships for your selected data object from Data 360. You can download the data models in the form of a Tableau data source file and import it for data exploration.

- - Click **Data Model** tab in Data 360.
    - Select one object at a time and click **Download Tableau Data Source File** button.
    - Download the file on your local machine as a .tds file.
    - Import the file in Tableau Desktop or Tableau Server for further data explorations.

## Fully Qualified Keys in Tableau

Fully Qualified Keys (FQKs) are composite keys that are used as the primary keys in Data 360. FQKs help resolve key conflicts that arise when data from different source systems is brought into Data 360. Keys can conflict when data is harmonized into one data model object.

All keys include two components.

- The primary key provided by the data source.
- The key qualifier that’s configured within Data 360.

When you build your own data model in Tableau using data from Data 360 check if the data has key qualifiers enabled. For adhoc table joins, you must include the key qualifier field to use a composite key. Add `IFNULL()` function in joins if the key qualifiers aren’t configured in Data 360.

![key qualifier](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360a_tableau_keyqualifier.png)

![keyqualifier is null](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360a_tableau_keyqualifier_isnull.png)

The Tableau Data Source file contains all the relationships that are defined in Data 360 data model. If key qualifiers are enabled in your Salesforce org then they're automatically included in the relationships for the data model. Null values in key qualifiers are also handled with `IFNULL()` function.

For more information, see [Fully Qualified Keys](https://help.salesforce.com/s/articleView?id=data.c360_a_fully_qualified_keys.htm&release=264.0.0&type=5 "Use Fully Qualified Keys (FQK) to avoid key conflicts when data from different sources are harmonized in the Data 360 data model.")

#### See Also

- [_Salesforce Help_: Data Model Concepts](https://help.salesforce.com/s/articleView?id=data.c360_a_understanding_and_using_the_data_model.htm&release=264.0.0&type=5 "Improve the interoperability of data across applications, and map data between your connected data sources and the Data 360 Customer 360 Data Model.")
- [_Tableau Help_: Get Started](https://help.tableau.com/current/pro/desktop/en-us/gettingstarted_overview.htm)