---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2a96813a689104725673a07c4299c5b22c24143c83808699c14aaae04848acc
title: Connect to Data Sources with the Connector Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_connector_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_connector_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83ba0aad1984e2f26f738aa9ba492e86b676b77c7e083172a75256a4ec1accf8
description: Centralize your data management by building a curated library of data connectors within the new Connector Catalog. This unified interface shows all supported platforms alongside their specific connection features and requirements.
products:
  - Tableau Next
release: "264"
---
# Connect to Data Sources with the Connector Catalog

Centralize your data management by building a curated library of data connectors within the new Connector Catalog. This unified interface shows all supported platforms alongside their specific connection features and requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

When exploring the Data Connector Catalog, keep the following functionalities and visual cues in mind:

- **Beta vs. Generally Available (GA) Connectors:** Connectors are clearly labeled to indicate their release status. A beta tag highlights connectors that are available for evaluation and testing but may have limited support or ongoing refinements. Connectors without this label are generally available (GA), fully validated, and officially recommended for production use.
- **Reviewing Existing Connections:** Each connector tile features a dedicated link showing your current configurations. Clicking this link enables you to quickly view existing, active connections established for that particular data source before you decide to set up a new one.
- **Creating a New Connection:** Once you select your desired connector and click Next, the system automatically advances you to the connection creation page. Here, you can enter the required credentials, connection details, and authentication settings to deploy your new integration.

1. Open your workspace and select **Add**, then **Data** from the menu.
2. Click **From Connector** to open the Connectors Catalog.
    
    ![Connector Catalog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_connector_catalog.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note To switch the card view to a list view, click the list toggle.
3. To create a connection, click a connector and click **Continue**.
4. To use an existing connection, click the connections link in the connector then click **Continue**.
    
    ![Connector Catalog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_connector_catalog_2.png)
5. Select one of the available connections and click **Add**.
    
    ![Connector Catalog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_connector_catalog_3.png)

- **[Data Source Connectors](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_external_database.htm&release=264.0.0&type=5)**  
    Connect Tableau Next to external data sources, including Amazon Redshift, Databricks, Google BigQuery, Snowflake, and PostgreSQL databases.
- **[Set a Primary Key and Category for a Data Lake Object](https://help.salesforce.com/s/articleView?id=analytics.tua_data_dlo_primary_key_category.htm&release=264.0.0&type=5)**  
    Review and customize the primary key and category of a data lake object (DLO) as you create it from a Salesforce data connection in Tableau Next. By default, the category is set to Other.
- **[View Data Lake Object Details and Manage Governance Tags](https://help.salesforce.com/s/articleView?id=analytics.tua_data_dlo_details_panel.htm&release=264.0.0&type=5)**  
    View the primary key, category, and source table of a data lake object (DLO) from the Tableau Next Details panel. Add or remove governance tags directly from this panel to keep your data properly classified.
- **[Create a Named Credential for Tableau Next External Connections](https://help.salesforce.com/s/articleView?id=analytics.tua_data_named_credentials.htm&release=264.0.0&type=5)**  
    Create a named credential in Setup, and then use it with the Named Credential authentication method when you configure an external connection.
- **[Review Data Uploaded to Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_review_data.htm&release=264.0.0&type=5)**  
    After you upload an existing data asset or a file to a Tableau workspace, you can review the fields and data types, along with up to 100 rows of data in each field. After reviewing, you can use newly uploaded data immediately for models or visualizations.