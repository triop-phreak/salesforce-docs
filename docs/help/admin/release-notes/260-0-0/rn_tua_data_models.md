---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c936349a2b14d75bd3e734f5a420c4e1e93b7c2329c61c3975145f538c667913
title: New Features for Data in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_data_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_models.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 460d5ba38a0a0445d0ea45434e00f5588cbaf6818b9f55199960bf2fb098a695
description: Bring in data from any source and inspect it to ensure data integrity. Create a single source of truth for reliable, governed, reusable models, and streamlined data management.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Features for Data in Tableau Next

Bring in data from any source and inspect it to ensure data integrity. Create a single source of truth for reliable, governed, reusable models, and streamlined data management.

- **[Scale Data Ingestion with Enhanced Large File Support](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_large_file.htm&release=260&type=5)**  
    You can now handle large-scale data imports more efficiently with increased file limits. The maximum file size is now 2 GB with 100 columns for CSV files, and 100 MB with 500 columns for XLSX files. These expanded limits apply to file uploads from your local machine, enabling you to import massive and complex datasets without external data preparation tools.
- **[Boost Query Performance for External Data with Data Acceleration](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_acceleration.htm&release=260&type=5)**  
    Improve the speed and reliability of external Data Lake Objects by using data caching to store frequently accessed information. Data acceleration acts as a high-speed local accelerator for federated data, copying it into a temporary cache to process it with minimal latency. Select between full or incremental refreshes to keep your data current and ready for high-demand querying.
- **[Get Your Data Connections with the Tableau Next Connector Catalog](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_connector_catalog.htm&release=260&type=5)**  
    Create and manage your library of data connectors with the new Connector Catalog. This feature provides a view of all supported connectors, including Snowflake, and Google BigQuery, alongside their specific connection features. Easily identify which connectors have existing active connections and maintain a cleaner data environment.
- **[Locate Data Tables Quickly with Enhanced Connection Search](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_connection_search.htm&release=260&type=5)**  
    Find specific schemas and tables within a data source by using keyword searches. Search results maintain their folder hierarchy and automatically expand parent schemas to provide immediate context for your data. This search capability eliminates manual scrolling in high-volume data environments and makes sure that you can access every available table instantly.
- **[Update Existing Data Lake Objects Directly in Your Workspace](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_edit_dlo.htm&release=260&type=5)**  
    You can now manage data visibility and system speed in your workspace. This update supports actions such as reassigning data sources to different data spaces and renaming fields that align with business terminology. Also, you can improve data performance by setting custom refresh intervals and acceleration for faster data retrieval.
- **[Refresh Tableau Next Data with Excel and CSV File Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_reupload.htm&release=260&type=5)**  
    Maintain a single source of truth by replacing existing data with updated Excel and CSV files. Use the same upload interface to support Excel files up to 10 MB and CSV files up to 100 MB. This process preserves your established data structures while enabling you to work with the latest records available.
- **[Upload Excel Files Directly to Your Tableau Next Workspace (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_excel_connector_ga.htm&release=260&type=5)**  
    Expand your data exploration by bringing local Excel files into your workspace to create native Data Cloud assets without complex integrations. You can upload files up to 100 MB and 500 columns, enabling you to build custom datasets for high-level analysis.
- **[Generate Answers Directly from Tableau Next with MCP Server](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_generate_answers_directly_from_tableau_next_with_mcp_server.htm&release=260&type=5)**  
    Bring analytics and secure data to any MCP-compliant AI client, transforming your data into actionable insights. Seamlessly leverage Tableau Next’s governed analytics, metadata, and semantic models within your AI ecosystem.
- **[Monitor Your Data Objects and Connections in Tableau Next (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_monitor_beta.htm&release=260&type=5)**  
    From Tableau Next Data Monitor, review and track your data lake objects (DLOs) and connections that are referenced by your workspaces. Understand detailed information about your data objects and data connections, including status and source workspace. You can also open each asset directly from the monitor.