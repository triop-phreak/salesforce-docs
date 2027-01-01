---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb13bd7a858e7efcc149abb7731b173fad9998e73387a43ae6fe55c1db1a1bdb
title: Export a Backup to an SQL Database
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/administration_o_backup_export_sql.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_sql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22b3e46d1dc95e5084689cf9db993afe1a20dd993ec6f5460f67c6b7f4673bcc
description: You can export manually backup data to an SQL database using a generated SQL script which inserts all data and relationships into the database. You can export a full backup or a backup of selected objects.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Export a Backup to an SQL Database

You can export manually backup data to an SQL database using a generated SQL script which inserts all data and relationships into the database. You can export a full backup or a backup of selected objects.

Backup export is supported to MySQL, Oracle, PostgreSQL, and MS-SQL databases.

MySQL databases can be configured with an endpoint prior to exporting a backup, allowing users to push data directly from the Own Data Platform into the database. This allows MySQL exports to be automated to the configured endpoint.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Own is not responsible for data exported to an external storage and cannot be held responsible for the security, privacy, or protection of data in any external storage. Users are responsible for their security and privacy outside of the Own Data Platform.

1. Navigate to the service to be exported.
2. Click Export. The Export Backup window appears.
3. On the "Export to" drop-down list, select SQL or MySQL.
4. If SQL was selected, under Select format, select which format to export the data for.
5. If MySQL was selected, under Select Endpoint, select the preconfigured endpoint for the MySQL database.
6. Select whether to export All or Specific objects.
7. If you selected Specific, select which objects to export.
8. Click Export.
9. A warning message is displayed if the MySQL endpoint is not secure. If this occurs, review the endpoint configuration to better protect the data being exported. To proceed with the export, click "Yes, export".
    
    The export process starts and the Jobs tab is displayed.
10. Once the export job is complete, review the job for compressed and uncompressed download links.