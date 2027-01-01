---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7296062f6c94b1858d9d6d8cd4ad27ff15bf33cd0d2c1ff50508644628367358
title: Connect to Azure PostgreSQL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_azure_postgresql.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_azure_postgresql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d2f7f798bccafbc00ecc113f3511b7eebdcb10928e23585cf144328ff13bf57
description: Bring your Azure PostgreSQL data into Tableau Next with the Azure PostgreSQL connector.
products:
  - Tableau Next
release: "264"
---
# Connect to Azure PostgreSQL

Bring your Azure PostgreSQL data into Tableau Next with the Azure PostgreSQL connector.

## Connect to Azure PostgreSQL

1. In a Tableau Next workspace, click **Add**.
2. Select Data, and then select **From Connector**.
3. Locate and select the Azure PostgreSQL connector.
4. Configure the connection details, and then click **Sign In**.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30209e89">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30209e91">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e89 ">Connection Name</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e91 ">Identifies the connections. Use a convention that lets you easily distinguish between
                different connections.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e89 ">Username</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e91 ">Enter <kbd>username</kbd>.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e89 ">Password</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e91 ">Enter <kbd>password</kbd>.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e89 ">Connection URL</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e91 ">
                <p>Database URL of the Azure PostgreSQL database.</p>
                <p>URL format is </p>
                <p>URL format is
                  <code>{hostname}.postgres.database.azure.com{:port}</code>
                </p>
                <p>Hostnames are 1–63
                  lowercase letters (a–z), numbers (0–9), or hyphens (-). Hostnames can’t start or end with
                  ‌a hyphen.</p>
                <p style="margin-bottom:0;">The port is optional. If included, the port is 4–5 numbers (0–9) and
                  prefixed with a colon (:).</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e89 ">Database</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e91 ">Name of the database.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e89 ">Schema</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d30209e91 ">Database schema.</td>

            </tr>
          </tbody>
        </table>