---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dea57b0b421c0794ace9cc2a31fce59c69057f723f7fd4534ed8eac360bca26
title: Adding or Editing Database Integrations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_export_add_int.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_export_add_int.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae59d56eb6be77a3b037a8a8e82ebf8a7933c38b9c3cea1aa75943645f7d3c7d
description: Before creating a database export, configure an external database to import data from Marketing Cloud Intelligence. The database user requires INSERT and DELETE permissions for at least one table. Capitalize the table name for Snowflake databases to avoid connection failures.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Adding or Editing Database Integrations

Before creating a database export, configure an external database to import data from Marketing Cloud Intelligence. The database user requires INSERT and DELETE permissions for at least one table. Capitalize the table name for Snowflake databases to avoid connection failures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47369e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47369e38 ">To add or edit database integrations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47369e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From your workspace settings, on the left window, click **Integrations**.
2. Select the **Database** tab.
3. All database integrations appear here. To create an integration, click **Create New Integration**.
4. Select the vendor.
5. Enter a name.
6. Configure the connection details, including host, port, database, warehouse, role, and account.
7. To use a connection string instead, click **Or**, and then enter the string used for the connection.
8. Define the authentication details, including user, password, and if necessary, private key.
9. Before you create the integration, check it to make sure that it works and is valid. At the top right-hand side of the page, click **Validate Connection**.
10. If there are any errors, a red information icon appears that you can click to view more details. If the integration is valid, click **Create**.