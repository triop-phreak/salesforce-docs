---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8a3e9fabaf28f4886c36931fff29100e77a3a7cb7f90ca1e2abd6bec9facbdb
title: Connect Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_data_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_connect.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ab547f84abe9315fe81f4822cade791547229e5c19a11cb16713917747d69cf
description: Bring data into Data 360 by either ingesting data or connecting metadata using data federation.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Connect Data

Bring data into Data 360 by either ingesting data or connecting metadata using data federation.

- **[Troubleshoot Ingestion Errors with Problem Records DLOs](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_problem_records_dlo.htm&release=260&type=5)**  
    Automatically capture and isolate data that fails during the ingestion process with the Problem Records Data Lake Object (DLO). Instead of losing data due to formatting errors or system mismatches, Data 360 isolates these specific records into this DLO for easier troubleshooting.
- **[Capture Real-Time Engagement Data with Page Type for Google Analytics 4](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_websdk_page_type.htm&release=260&type=5)**  
    Leverage the Salesforce Web SDK to gather real-time user browsing, activity, and engagement data using the Page Type feature. By integrating with Google Analytics 4 (GA4), you can capture page types and contextual attributes to power personalized digital experiences.
- **[Confirm Salesforce CRM Connection Changes for Enhanced Security](https://help.salesforce.com/s/articleView?id=release-notes.rn_confirm_salesforce_crm_connection_changes.htm&release=260&type=5)**  
    Enhance security by confirming your intent when you reauthenticate or disconnect a Salesforce CRM org. This step confirms your agreement that the Data 360 org retrieves—or stops retrieving—data from your source org, enhancing security.
- **[Connect to Databricks on Azure with Private Connect](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_connect_to_databricks_on_azure_with_private_connect.htm&release=260&type=5)**  
    With Private Connect, you can now create a direct and secure network path between your Data 360 tenant and private Databricks instances on Azure. This connection bypasses the public internet and makes sure that you access your data lake without opening any non-private network paths.
- **[Connect to More Unstructured Data Sources (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_connect_to_more_unstructured_data_sources_generally_available.htm&release=260&type=5)**  
    Incorporate GitHub, Jira, Helpjuice, and Adobe Experience Manager into your production Data 360 environments. These unstructured connectors are now generally available and give you access to more of your business-critical data sources.
- **[Connect to Snowflake on Azure with Private Connect](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_connect_to_snowflake_on_azure_with_private_connect.htm&release=260&type=5)**  
    Private Connect establishes a direct and secure network path between your Data 360 tenant and private Snowflake or Databricks instances on Azure. This connection bypasses the public internet, making sure that you access your data lake without opening any non-private network paths.
- **[Connect Unstructured Data to Government Cloud Orgs](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_connect_unstructured_data_to_government_cloud_orgs.htm&release=260&type=5)**  
    Get broader access to your data without leaving your compliance-ready environment by using Data 360 connectors in Government Cloud. Expanded connector support reduces the need for workarounds and manual data handling.
- **[Control Website Data Ingestion with Web Content Crawler and Sitemap Connectors](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_ingest_specific_content_with_the_web_content_crawler_and_sitemap_connectors.htm&release=260&type=5)**  
    Manage and filter the data ingested from your websites with new configuration options for the Web Content Crawler and Sitemap connectors. Get enhanced flexibility to target specific page content, manage crawl scope, and avoid duplicate data.
- **[Ingest Adobe Experience Manager (AEM) Assets into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_ingest_aem_assets_into_data_360.htm&release=260&type=5)**  
    Use the Adobe Experience Manager (AEM) connector to ingest Adobe assets into Data 360. AI agents can then access your Adobe content for more informed responses, better customer insights, and enhanced project visibility.
- **[Ingest Box Content into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_connect_box_connector.htm&release=260&type=5)**  
    Connect your Box content to Data 360 to enhance the reliability and context of AI agent responses. This integration ensures that your AI agents have access to the latest marketing, ecommerce, documentation, and sales materials, leading to more effective and satisfying user interactions.
- **[Ingest Helpjuice Knowledge Articles into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_ingest_helpjuice_articles_into_data_360.htm&release=260&type=5)**  
    Use the Helpjuice connector to ingest Helpjuice knowledge articles into Data 360. With Helpjuice knowledge articles ingested into Data 360, AI agents access your Helpjuice content for more informed responses, better customer insights, and enhanced project visibility.
- **[Ingest Site Pages and Site Assets into Data 360 (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_sharepoint_site_pages_and_site_assets_ga.htm&release=260&type=5)**  
    Expand your SharePoint content ingestion beyond documents to include site pages and their supporting assets. With the Microsoft SharePoint Unstructured (Site Pages & Site Assets) connector, you can ingest modern SharePoint pages—such as announcements and knowledge articles—along with their associated images, media, and resources as a part of the Site Assets library into Data 360 to power AI and search experiences. This feature is now generally available.
- **[Ingest Unstructured Documents with the Microsoft SharePoint Unstructured Data (Documents) Connector (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_mssharepoint_unstructured_documents_connector_ga.htm&release=260&type=5)**  
    Ingest unstructured documents from Microsoft SharePoint directly into Data 360 to power AI and search experiences. With the Microsoft SharePoint Unstructured (Documents) connector, you can transform your SharePoint repository into an AI-ready knowledge base. This feature is now generally available.
- **[Ingest YouTube Videos into Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_ingest_youtube_videos_into_data_cloud.htm&release=260&type=5)**  
    Integrate your YouTube videos into your AI strategy using the Data Cloud YouTube connector. AI agents leverage this content to provide reliable answers during interactions with your users. The connector filters and ingests videos and optional captions stored on YouTube.
- **[Private Connect Moves to Admin Tools](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_private_connect_moves_to_admin_tools.htm&release=260&type=5)**  
    The Private Connect menu is now in a new location under Admin Tools in the Data Cloud Setup menu. This change places Private Connect in a more logical location, making the menus easier to find.
- **[Provide Schema-Level Prompts to Guide Extraction in Document AI for Data 360](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_config_prompt_document_ai.htm&release=260&type=5)**  
    Achieve higher precision in your Document AI models by providing global instructions that apply to the entire document rather than to specific fields or tables. Set instructions to ignore specific sections or define a primary extraction language, ensuring your models handle complex documents with better context. These global instructions allow you to guide model behavior across the full scope of a document, making it easier to manage multi-language extractions and excluded content.
- **[Re-enable a Disabled Salesforce CRM Connector Data stream Field](https://help.salesforce.com/s/articleView?id=release-notes.rn_reenable_crm_data_stream_field.htm&release=260&type=5)**  
    Resume data ingestion for a previously disabled field in a Salesforce CRM data stream. If a field becomes relevant again, you can re-enable it without creating a new data stream.
- **[Support for Snowflake Instances on Different AWS Regions](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_private_connect_supports_cross_region_instances_for_snowflake_on_aws.htm&release=260&type=5)**  
    Private Connect now supports Snowflake instances that are located in a different AWS region than Data 360.