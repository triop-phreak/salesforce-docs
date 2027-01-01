---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acb669bc46fe3e85761ba80b897ebf9482936435f232efc9eb83fb099c2e84e4
title: Use Database Exports to Export Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_anlyz_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eda5312a4883ef8899c089826ae4941017d65b25bae7f6ea8d51d509f0a4fd95
description: Export data from Marketing Cloud Intelligence Data Pipelines, and connect it to an enterprise database such as Snowflake and PostgreSQL. With Database Exports, automate the export of MDP marketing data. Enhance enterprise-wide analytics by making marketing insights accessible, and get a full view of your company’s data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use Database Exports to Export Datasets

Export data from Marketing Cloud Intelligence Data Pipelines, and connect it to an enterprise database such as Snowflake and PostgreSQL. With Database Exports, automate the export of MDP marketing data. Enhance enterprise-wide analytics by making marketing insights accessible, and get a full view of your company’s data.

- **[Create a Database Export](https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_export_create.htm&release=264.0.0&type=5)**  
    Create a database export to export marketing data from Marketing Cloud Intelligence Data Pipelines, and import it to an external database. Select the criteria that you want to export, define scheduling to determine when the export occurs, and map the source data fields to the database fields.
- **[Define the Data to Export](https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_export_define.htm&release=264.0.0&type=5)**  
    Define the source dataset by selecting the dataset, required dimensions, and measurements and date range.
- **[Configure the Destination Database and Connect Data](https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_export_config_dest.htm&release=264.0.0&type=5)**  
    Set the external database where you’re exporting the data to. Databases are configured in Workspace Integrations. Configure the database first, and then you can select it.
- **[Configure the Database Export Feed](https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_export_config_feed.htm&release=264.0.0&type=5)**  
    After you connect to the database and map your fields, configure how the exported data is inserted into your database table and how often to execute the export. This step defines what happens when new data is loaded into the database and how to handle it.
- **[Troubleshoot Database Exports](https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_export_trouble.htm&release=264.0.0&type=5)**  
    After a database export is created, view and manage exports execution in the History tab. If an export fails, troubleshoot to find out what happened. You can download a report, and even rerun or reprocess it.
- **[Adding or Editing Database Integrations](https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_export_add_int.htm&release=264.0.0&type=5)**  
    Configure an external database to import data from Marketing Cloud Intelligence Data Pipelines. You configure the database before creating a database export. The user whose credentials are used when connecting to the database must have INSERT and DELETE permissions for at least one table in the database.