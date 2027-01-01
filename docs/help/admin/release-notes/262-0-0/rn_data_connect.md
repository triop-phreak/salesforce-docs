---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3dbff8bf5d849a70c02800a6e7c65f80c0c5e82e6e08905000fecbc90a0b978
title: Connect Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_data_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_connect.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4499f6bb95377b026910a268f9979c03980f1443b5ecd0aa6fb03a915e2efed9
description: Bring data into Data 360 by either ingesting data or connecting metadata using data federation.
products:
  - Cross Cloud
release: "262"
---
# Connect Data

Bring data into Data 360 by either ingesting data or connecting metadata using data federation.

- **[Automatically Enable the Correct Permissions for Copy Field Enrichments](https://help.salesforce.com/s/articleView?id=release-notes.rn_automatically_enable_the_correct_permissions_for_copy_field_enrichments.htm&release=262.0.0&type=5)**  
    Now admin users or users with the Manage Profiles and Permission Sets or Manage Users permissions can automatically give the C2C user the correct permissions needed to activate copy field enrichments on most entities. Previously, you manually assigned copy field enrichments permissions. If the user doesn’t have the correct permissions to auto-enable, or if the entities require org-wide permissions, Salesforce displays the UI to manually assign permissions.
- **[Troubleshoot Ingestion Errors with Problem Records DLOs](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_problem_records_dlo.htm&release=262.0.0&type=5)**  
    Automatically capture and isolate data that fails during the ingestion process with the Problem Records Data Lake Object (DLO). Instead of losing data due to formatting errors or system mismatches, Data 360 isolates these specific records into this DLO for easier troubleshooting.
- **[Ingest Structured Data from Databricks (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_databricks_ga.htm&release=262.0.0&type=5)**  
    Bring data from your Databricks lakehouse into Data 360 using batch processing for use in segmentation, activation, and identity resolution. This connector is now generally available.
- **[Send Events with the Other Category via the Server-to-Server API](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_s2s_other_event_category.htm&release=262.0.0&type=5)**  
    The **Server-to-Server** (S2S) API now supports the `Other` event category. Correctly classify events from sources such as Agentforce, IoT devices, retail POS systems, and business process workflows.
- **[Ingest Data from Other Sources with the Server-to-Server API](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_s2s_other_sources.htm&release=262.0.0&type=5)**  
    The new **Data from Other Sources** option uses three fields (`eventId`, `eventType`, and `dateTime`) to make data ingestion more flexible. Ingest data from non-web and non-mobile sources, such as Agentforce conversations, POS transactions, IoT device telemetry, and self-service kiosks, by using the Server-to-Server (S2S) API. Previously, the S2S API prevented data ingestion from sources that lack browser or app context.
- **[Track User Engagement with Time Tracking in the Data 360 Web SDK](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_web_sdk_time_tracking.htm&release=262.0.0&type=5)**  
    Automatically track user engagement metrics, including time on page and session duration, with the Time Tracking feature. Monitor user activity and send events when specific engagement thresholds are reached. Use these metrics to understand how users interact with your content.
- **[Connect to Relational Databases with Batch Ingest and Zero Copy (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_rdb_connectors_ga.htm&release=262.0.0&type=5)**  
    Expand your data ecosystem and reduce data movement by connecting to relational databases using batch ingest or Zero Copy (Query Federation) in Data 360. Ten connectors spanning PostgreSQL, MySQL, Oracle, SQL Server, and MariaDB across AWS RDS, AWS Aurora, Azure, and Heroku are now generally available for both data integration methods.
- **[Authenticate Databricks File Federation Connector with an Identity Provider](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_dbx_file_fed_idp_auth.htm&release=262.0.0&type=5)**  
    You can now use federated authentication when connecting to your Databricks zero copy file federation data streams by configuring Salesforce as an OIDC-based identity provider (IdP). Using Salesforce as an IdP provides a secure and robust role-based authentication when streaming data from Databricks. You can still use your Catalog Access Token for authentication when setting up a connection.
- **[Federate Data from AWS Glue Data Catalog (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_aws_glue_connector_ga.htm&release=262.0.0&type=5)**  
    Use the AWS Glue Data Catalog connector to federate data from either Glue-managed Apache Iceberg tables or Glue-managed AWS S3 tables. The pattern of data federation used is called file federation. This connector is now generally available.
- **[Ingest Guru Cards into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_ingest_guru_cards_into_data_cloud.htm&release=262.0.0&type=5)**  
    Ingest your organization's Guru cards into Data 360 using the connector designed for Guru. This connector is designed to ingest all cards stored in Guru and filters them based on your selection. AI agents use this content to provide reliable answers in their interactions with your users.
- **[Extract Custom Metadata from Web Content Connectors](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_web_connector_metadata_extraction.htm&release=262.0.0&type=5)**  
    Define custom metadata fields to extract from pages crawled by the Web Crawler and Sitemap connectors. Use jQuery selectors to target HTML elements and extract text content or attributes from each crawled page.
- **[Ingest Data from Microsoft Fabric into Data 360 (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_microsoft_fabric_connector_ga.htm&release=262.0.0&type=5)**  
    Use the Microsoft Fabric connector to ingest data into Data 360. This connector is now generally available.
- **[Ingest Confluence Cloud Content into Data 360 (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_confluence_unstructured_connector_ga.htm&release=262.0.0&type=5)**  
    Centralize your organization's knowledge base content for AI and search experiences by ingesting unstructured content from Confluence Cloud into Data 360. With the Confluence Unstructured connector, bring in pages, blog posts, comments, and attachments using a batch connection method. This connector is now generally available.
- **[Federate Data from Microsoft Fabric OneLake (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_microsoft_fabric_onelake_file_fed.htm&release=262.0.0&type=5)**  
    Use the Microsoft Fabric OneLake connector to federate data from Microsoft OneLake to Data 360. The pattern of data federation used is called file federation.
- **[Access CRM Data in Real Time Without Pipeline Delays (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_accelerated_data_ingest_ga.htm&release=262.0.0&type=5)**  
    Eliminate data pipeline delays and access your CRM customer profiles instantly for decision-making, timely communications, and agentic conversations. Accelerated Data Ingest pushes CRM data updates directly into the real-time layer instead of routing through the standard Data 360 pipeline.
- **[Promote Zero Copy Configurations Without Recreating Connections](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_update_db_schema_in_zc_datakits.htm&release=262.0.0&type=5)**  
    Promote zero copy configurations across environments with different database structures without deleting and recreating connections. Edit the target database, schema, or table for zero copy data streams after you deploy a data kit. The connection updates in place and preserves your downstream data model mappings, segments, and activations.
- **[Connect Data 360 to Snowflake on Azure with a Salesforce-Managed Private Network Route](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_private_connect_multicloud_snowflake_azure.htm&release=262.0.0&type=5)**  
    Use Private Connect Multicloud for Data 360 to establish a secure, private connection between Data 360 and your Snowflake on Azure data source. Salesforce provisions and maintains the Azure private endpoints on your behalf—no AWS or Azure configuration required on your end. Each Snowflake URL supports one Data 360 tenant.
- **[Ingest Historical File Attachments to Enhance Search](https://help.salesforce.com/s/articleView?id=release-notes.rn_ingest_historical_file_attachments_to_enhance_search.htm&release=262.0.0&type=5)**  
    Use the Salesforce CRM connector to ingest historical file attachments into Data 360 automatically. Historical file attachments include content files, such as documentation or customer support files, that were attached to Salesforce objects before you created the Salesforce CRM connection or content data streams. Data 360 converts the historical content into searchable vectors and improves the efficiency of generative AI, analytics, and automation while preserving search context.
- **[Ingest Google Drive Content into Data 360 with the Google Drive Unstructured Connector (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_summer_2026_google_drive_unstructured_connector_ga.htm&release=262.0.0&type=5)**  
    Bring your unstructured Google Drive content into Data 360 to power AI and search experiences. With the Google Drive Unstructured connector, you can sync files and folders from shared and personal drives so that they're searchable across CRM and Slack. This feature is now generally available.
- **[Push Flare Content into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_flare_push_connector.htm&release=262.0.0&type=5)**  
    Import your organization's MadCap Flare technical documentation into Data 360 using the Flare Push Connector. Configure Flare to publish HTML5 content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.
- **[Push IXIA CCMS Content into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_ixia_ccms_connector.htm&release=262.0.0&type=5)**  
    Import your organization's IXIA CCMS content into Data 360 using the IXIA CCMS Push Connector. Configure IXIA CCMS to publish content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.
- **[Push Heretto Content into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_heretto_push_connector.htm&release=262.0.0&type=5)**  
    Import your organization's Heretto content into Data 360 using the Heretto Push Connector. Configure Heretto to publish content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.
- **[Push Tridion Content to Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_tridion_push_connector.htm&release=262.0.0&type=5)**  
    Import your organization's Tridion content into Data 360 using the Tridion Push Connector. Configure Tridion to publish content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.
- **[Push Unstructured Content Over SFTP to Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_sftp_unstructured_connector.htm&release=262.0.0&type=5)**  
    Import unstructured content from any source system into Data 360 using the SFTP Unstructured Connector. Push content via SFTP to a Data 360 staging area, where it's automatically ingested, harmonized, and indexed for semantic search so that Agentforce agents can use it to answer questions.
- **[View a New Metadata Sync Status for Schema Version Mismatches](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_dc1_schema_error_status.htm&release=262.0.0&type=5)**  
    When your Data 360 home org and companion org have mismatched schema versions, Data Cloud One now shows a new Schema Version Error status so that you can quickly identify why metadata syncing paused. Already synced metadata remains fully usable while the mismatch is unresolved, and syncing resumes when the schema versions match again. Previously, you couldn't distinguish a schema version mismatch from other sync failures.