---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22cce3a61d1d709c364b6ddd333d76822a12c9afb50bddfaa076f80bc9cc9c7b
title: Connect to Databricks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_add_databricks.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_databricks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8aa48a8066b8020ace1143771960bdb21a3e00bedf50c66fe0e94ce478f2cd81
description: Bring your Databricks data into Tableau Next with the Databricks connector.
products:
  - Tableau Next
release: "264"
---
# Connect to Databricks

Bring your Databricks data into Tableau Next with the Databricks connector.

## Connect to Databricks

1. In a Tableau Next workspace, click **Add**.
2. Select Data, and then select **From Connector**.
3. Locate and select the Databricks connector.
4. Configure the connection details, and then click **Sign In**.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60649e89">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60649e91">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">Connection Name</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">Identifies the connections. Use a convention that lets you easily distinguish between
                different connections.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">Credential Type</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">
                <p>Select <strong class="uicontrol">Service Principal
                    Authentication</strong></p>
                <p>or</p>
                <p style="margin-bottom:0;"><strong class="uicontrol">Username and Password</strong>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">Auth Client Id</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">For service principal authentication, enter the client id.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">Auth Client Secret</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">For service principal authentication, enter the client secret.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">Username</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">For Username and Password authentication, enter the user name.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">Password</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">For Username and Password authentication, enter the password.</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">&nbsp;</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">&nbsp;</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">Connection URL</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">The server hostname of the SQL warehouse along with the port number. For example:
                <kbd>adb-8903155206260665.5.azuredatabricks.net:443</kbd>.
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e89 ">Http Path</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d60649e91 ">The path to the SQL warehouse in Databricks..</td>

            </tr>
          </tbody>
        </table>