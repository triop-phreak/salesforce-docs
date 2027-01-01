---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63da2c2198e8cf5f5b713707f3b5a53db3e26d4051d5bcb52969545e971b3538
title: Connect to AWS RDS PostgreSQL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_aws_rds_postgresql.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_aws_rds_postgresql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cad8494fdf8120761e85db3b9f7ada2c2d6a0e75b228714731a45b772c28085
description: Bring your AWS RDS PostgreSQL data into Tableau Next with the AWS RDS PostgreSQL connector.
products:
  - Tableau Next
release: "264"
---
# Connect to AWS RDS PostgreSQL

Bring your AWS RDS PostgreSQL data into Tableau Next with the AWS RDS PostgreSQL connector.

## Connect to AWS RDS PostgreSQL

1. In a Tableau Next workspace, click **Add**.
2. Select Data, and then select **From Connector**.
3. Locate and select the AWS RDS PostgreSQL connector.
4. Configure the connection details, and then click **Sign In**.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34598e89">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34598e91">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e89 ">Connection Name</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e91 ">Identifies the connections. Use a convention that lets you easily distinguish between
                different connections.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e89 ">Username</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e91 ">Enter <kbd>username</kbd>.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e89 ">Password</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e91 ">Enter <kbd>password</kbd>.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e89 ">Connection URL</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e91 ">
                <p>Enter the URL of the AWS Aurora PostgreSQL database.</p>
                <p>URL format is
                </p>
                <p>{section1}.{section2}.{section3}.rds.amazonaws.com{:port}</p>
                <p>* Section 1 is 1–63
                  lowercase letters (a–z), numbers (0–9), or hyphens (-).</p>
                <p>* Section 2 is 1–20
                  characters, including uppercase (A–Z) or lowercase letters (a–z), numbers (0–9),
                  underscores (_), or hyphens (-).</p>
                <p>* Section 3 is 1–100 characters, including
                  uppercase (A–Z) or lowercase letters (a–z), numbers (0–9), underscores (_), or hyphens
                  (-).</p>
                <p style="margin-bottom:0;">* The port is optional. If included, the port is 4–5 numbers (0–9) and prefixed
                  with a colon (:).</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e89 ">Database</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e91 ">Enter the name of the database.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e89 ">Schema</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d34598e91 ">Enter the schema name.</td>

            </tr>
          </tbody>
        </table>