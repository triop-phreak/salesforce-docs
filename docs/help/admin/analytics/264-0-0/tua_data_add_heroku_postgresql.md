---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c80f52f24e2c2dc771bc8709ab569908dd3c1eea0f717227ca9646f476689285
title: Connect to Heroku PostgreSQL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_heroku_postgresql.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_heroku_postgresql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b78996c35c4800292e0c03138ad9a269cb13b44808ca417631e89dbb96264a33
description: Bring your Heroku PostgreSQL data into Tableau Next with the Heroku PostgreSQL connector.
products:
  - Tableau Next
release: "264"
---
# Connect to Heroku PostgreSQL

Bring your Heroku PostgreSQL data into Tableau Next with the Heroku PostgreSQL connector.

## Connect to Heroku PostgreSQL

1. In a Tableau Next workspace, click **Add**.
2. Select Data, and then select **From Connector**.
3. Locate and select the Heroku PostgreSQL connector.
4. Configure the connection details, and then click **Sign In**.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17446e89">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17446e91">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Connection Name</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">Identifies the connections. Use a convention that lets you easily distinguish between
                different connections.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Connection URL</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">The PostgreSQL hostname and port.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Database</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">Name of the database.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Schema</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">Database schema.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Authentication Method</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">
                <p>Select <strong class="uicontrol">Username &amp; Password
                    Authentication</strong></p>
                <p>or</p>
                <p style="margin-bottom:0;"><strong class="uicontrol">Mutual TLS
                    Authentication</strong></p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Username</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">For Username &amp; Password authentication, enter
                <kbd>username</kbd>.
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Password</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">For Username &amp; Password authentication, enter
                <kbd>password</kbd>.
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Username</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">For Mutual TLS authentication, enter <kbd>username</kbd>.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">Password</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">For Mutual TLS authentication, enter <kbd>password</kbd>.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">SSL Root Certificate</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">
                <p>For Mutual TLS Authentication, enter the SSL root certificate or the CA certificate
                  that authenticates the server</p>
                <p>or</p>
                <p style="margin-bottom:0;"> select <strong class="uicontrol">Upload Private Key
                    File</strong> and upload the certificate.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">SSL Client Certificate</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">
                <p>For Mutual TLS Authentication, enter the SSL client certificate file that validates
                  the client </p>
                <p>or</p>
                <p style="margin-bottom:0;">select <strong class="uicontrol">Upload Private Key File</strong> and upload the
                  certificate.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e89 ">SSL Key </td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d17446e91 ">
                <p>For Mutual TLS Authentication, enter the Client privateSSL key </p>
                <p>or</p>
                <p style="margin-bottom:0;">select
                  <strong class="uicontrol">Upload Private Key File</strong> and upload the key file.
                </p>
              </td>

            </tr>
          </tbody>
        </table>