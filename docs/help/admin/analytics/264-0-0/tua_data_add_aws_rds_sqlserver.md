---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45fad469f70a8a48a14461abeeb1dce11dd4509c8181d96048a462388dea8b8c
title: Connect to AWS RDS SQL Server
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_aws_rds_sqlserver.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_aws_rds_sqlserver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d6d5fba6f1a835cf6695de7ffe6e2973fef9a2796c131a4f516d99a27f2a33f
description: Bring your AWS RDS SQL Server data into Tableau Next with the AWS RDS SQL Server connector.
products:
  - Tableau Next
release: "264"
---
# Connect to AWS RDS SQL Server

Bring your AWS RDS SQL Server data into Tableau Next with the AWS RDS SQL Server connector.

## Connect to AWS RDS SQL Server

1. In a Tableau Next workspace, click **Add**.
2. Select Data, and then select **From Connector**.
3. Locate and select the AWS RDS SQL Server connector.
4. Configure the connection details, and then click **Sign In**.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10977e89">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10977e91">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e89 ">Connection Name</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e91 ">Identifies the connections. Use a convention that lets you easily distinguish between
                different connections.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e89 ">Authentication Method</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e91 ">
                <p>Select <strong class="uicontrol">Username &amp; Password</strong></p>
                <p>or</p>
                <p style="margin-bottom:0;"><strong class="uicontrol">Active
                    Directory Password</strong>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e89 ">Username</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e91 ">&nbsp;</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e89 ">Password</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e91 ">&nbsp;</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e89 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e91 ">&nbsp;</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e89 ">Connection URL</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e91 ">
                <p>The URL follows this format:
                  {section1}.{section2}.{section3}.rds.amazonaws.com:{optional port}</p>
                <p>* Section 1 is 1–63 lowercase letters, numbers, or a dash.</p>
                <p>* Section 2 is 1–20 characters including lowercase letters, numbers, underscores, or a
                  dash.</p>
                <p>* Section 3 is 1–100 characters including letters, numbers, underscores, or a dash.</p>
                <p style="margin-bottom:0;">*Port is optional and 4–5 numbers.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e89 ">Database</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e91 ">Enter the name of the database.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e89 ">Schema</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10977e91 ">Enter the schema.</td>

            </tr>
          </tbody>
        </table>