---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69f6b133f857d34351f8b305c52e155d3c71d088ea1c059286ba824f3007ff50
title: Adding or Editing Database Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_anlyz_export_add_int.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_export_add_int.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc2b4cc7a508f00d73fa2953eb47565db87e201dd738cdcf64deb98f552f7645
description: Configure an external database to import data from Marketing Cloud Intelligence Data Pipelines. You configure the database before creating a database export. The user whose credentials are used when connecting to the database must have INSERT and DELETE permissions for at least one table in the database.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adding or Editing Database Integrations

Configure an external database to import data from Marketing Cloud Intelligence Data Pipelines. You configure the database before creating a database export. The user whose credentials are used when connecting to the database must have INSERT and DELETE permissions for at least one table in the database.

1. From your workspace settings, on the left window, click **Workspace Integration**.
2. Select the **Database** tab.
3. All database integrations appear here. To create an integration, click **Add Integration**.
4. Select the vendor.
5. Enter a name.
6. Configure the connection details, including host, port, database, warehouse, role, and account.
7. To use a connection string instead, click **Or**, and then enter the string used for the connection.
8. Define the authentication details, including user, password, and if necessary, private key.
9. Before you create the integration, check it to make sure that it works and is valid. At the top right-hand side of the page, click **Validate Connection**.
10. If there are any errors, a red information icon appears that you can click to view more details. If the integration is valid, click **Create**.