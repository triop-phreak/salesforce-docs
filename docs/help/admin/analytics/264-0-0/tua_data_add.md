---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 063cb257608f200a75954a869e7dd1ff43885272b5b84a6c0eeadd4a89b1cf50
title: Adding Data to a Tableau Next Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71508f741973369064c6a47240da367c1b19d987ce1a161238110047e933e911
description: You can analyze any data that's available in your workspace. You can access data in Data 360 from data assets such as an existing data model object (DMO), Data Lake Object (DLO) and Connections, or upload your own data from files or cloud-based resources. Changes you make in Tableau Next don't affect the source data in Data 360 or in your original files.
products:
  - Tableau Next
release: "264"
---
# Adding Data to a Tableau Next Workspace

You can analyze any data that's available in your workspace. You can access data in Data 360 from data assets such as an existing data model object (DMO), Data Lake Object (DLO) and Connections, or upload your own data from files or cloud-based resources. Changes you make in Tableau Next don't affect the source data in Data 360 or in your original files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

You can use these data types in Tableau Next.

 
| Data Asset | Description |
| --- | --- |
| Comma-separated value (CSV) | A text file that stores data in a table-like format. CSV files are commonly used to move data between applications and programs. The file can be up to 10 MB. For more information on what’s supported for CSV files, see [Supported File Formats in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_file_formats.htm&language=en_US). |
| Excel (.xlxs) | A file that stores data in spreadsheet format. .xlsx files are used for data organization, analysis, and visualization. The file can be up to 10 MB. For more information on what’s supported for .xlxs files, see [Supported File Formats in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_file_formats.htm&language=en_US). |
| Data model object (DMO) | A Data 360 metadata object that describes the structure and schema of data stored in one or more data lake objects. |
| Data lake object (DLO) | Contains the raw data ingested into Data 360 or referenced from an external system, such as Snowflake. A DLO can contain both raw data and data that is calculated during ingestion. |
| Calculated insight object (CIO) | A data model object created after a calculated insight is processed. You can connect to an existing CIO in Data 360 and add it as a data asset in your workspace. |
| Semantic model | A collection of metadata that describes a set of data stored in Data 360. A semantic model can have one or more data objects that describe the grouping of semantic definitions. It can also include metrics and calculated insights. |

- **[Add an Existing Data Asset to a Tableau Next Workspace](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_existing.htm&release=264.0.0&type=5)**  
    You can add existing assets such as data connections, data model objects, dashboards, and semantic models, to new or existing Tableau Next workspace.
- **[Upload Data to a Tableau Next Workspace Using a CSV File](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_csv.htm&release=264.0.0&type=5)**  
    Add your own data to a new or existing workspace using a CSV file. The data is parsed, verified, and added to a new data object. You can then use it in a semantic model, visualization, or dashboard.
- **[Upload Data to a Tableau Next Workspace That Use an Excel File](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_excel.htm&release=264.0.0&type=5)**  
    Convert local Excel data into native Data Cloud assets for semantic models and visualizations. Tableau Next supports Excel files up to 100 MB and 500 columns.
- **[Upload Salesforce CRM Data Directly into Tableau Next (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_salesforce_connections.htm&release=264.0.0&type=5)**  
    You can now convert standard and custom CRM objects into Data Lake Objects without leaving Tableau Next.
- **[View and Use Google Drive Data in Your Workspace](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_google_drive.htm&release=264.0.0&type=5)**  
    Work with Google Drive data in Tableau Next using an admin-managed connection. Analysts can browse and select CSV, XLSX, and Google Sheets files from authorized Shared Drives without configuring connections or managing separate login credentials.
- **[Connect Amazon S3 Files to Tableau Next Workspaces (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_S3_beta.htm&release=264.0.0&type=5)**  
    Optimize your data workflows by connecting Amazon S3 cloud storage directly with Tableau Next environments. The Amazon S3 connector (Beta) enables you to browse S3 buckets, locate datasets, and generate Data Lake Objects (DLOs) directly within Tableau Next workspaces.
- **[File Upload Processing Modes and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_data_upload_limits.htm&release=264.0.0&type=5)**  
    Upload processing modes in Tableau Next are based on file size and column count thresholds. Files exceeding standard limits are automatically queued for asynchronous processing, optimizing resource allocation without impacting platform stability.
- **[Monitor Your Data in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_monitoring.htm&release=264.0.0&type=5)**  
    Monitor your data objects, data connections, and data transforms created or referenced in workspaces directly in Tableau Next without switching contexts. Use the Tableau Next Data Monitor to track data assets, including status, refresh history, source workspace, and other details. To quickly find assets, use the filter or search on any tab.
- **[Visualize Your Data in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_explore.htm&release=264.0.0&type=5)**  
    Go beyond static preview and interact directly with your data to uncover insights and patterns.
- **[Batch Data Transforms in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_transform_builder.htm&release=264.0.0&type=5)**  
    A batch data transform is a repeatable series of operations that you can run when data updates. The first time that you run a batch data transform, it pulls in data and transforms it according to your definition. You can also run a transform manually or set it up to run at scheduled intervals.
- **[Connect to Data Sources with the Connector Catalog](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connector_catalog.htm&release=264.0.0&type=5)**  
    Centralize your data management by building a curated library of data connectors within the new Connector Catalog. This unified interface shows all supported platforms alongside their specific connection features and requirements.
- **[Adding Assets to a Data Space](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_assets_to_data_space.htm&release=264.0.0&type=5)**  
    A data space acts as a logical partition for organizing your data. The app places your assets in the Default data space. However, if other data spaces are available in Data 360, you can add assets to one of them.
- **[Rename Data Source Columns in Your Workspace](https://help.salesforce.com/s/articleView?id=analytics.tua_data_rename_column.htm&release=264.0.0&type=5)**  
    Optimize data clarity by renaming data source columns to align with your organization's business terminology. Modifying these field names in your workspace ensures that you interact with familiar labels during analysis.
- **[Search for Data Tables and Schemas](https://help.salesforce.com/s/articleView?id=analytics.tua_data_search.htm&release=264.0.0&type=5)**  
    Efficiently navigate Tableau Next data structures by searching for schemas and tables across all active connections in Tableau Next from the search bar. Scan your data sources and see matches that preserve their original folder hierarchy and context.
- **[Turn on Acceleration for Data Connections](https://help.salesforce.com/s/articleView?id=analytics.tua_data_enable_acceleration.htm&release=264.0.0&type=5)**  
    Data acceleration improves query performance by temporarily caching data in Data 360. Acceleration is off by default when you add an external database connection. You can turn it on by selecting Full Refresh or Incremental Refresh.
- **[Keep File-Based Connections Current](https://help.salesforce.com/s/articleView?id=analytics.tua_data_file_based_cache.htm&release=264.0.0&type=5)**  
    You can now set up the file-based connectors to run regular updates that ensure your Tableau Next dashboards and metrics show the most up-to-date information.
- **[Search File-Based Connections with Enhanced Search](https://help.salesforce.com/s/articleView?id=analytics.tua_data_file_based_search.htm&release=264.0.0&type=5)**  
    You can now search for files and folders by name in shared drives instead of navigating complex folder structures. This enhanced search extends beyond the local cache, enabling you to identify the correct files at a glance.
- **[Update Data Lake Objects with Excel and CSV File Refreshes](https://help.salesforce.com/s/articleView?id=analytics.tua_data_refresh.htm&release=264.0.0&type=5)**  
    Keep your analytics current by replacing existing data sources with updated Excel or CSV files directly within the Data Lake Object. This streamlined upload process maintains your established data structures while ensuring users always work with the latest records.
- **[Date and Datetime Formats in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_date_formats.htm&release=264.0.0&type=5)**  
    Tableau Next recognizes and supports multiple date and datetime formats.