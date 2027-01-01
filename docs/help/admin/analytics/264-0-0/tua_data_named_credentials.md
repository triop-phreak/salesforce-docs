---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bffbae7d5e58e1e9a8fc5ac1e647de2b4dfa9fc397a99686cb49b63476c6b18
title: Create a Named Credential for Tableau Next External Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_named_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42a016587db368014c01ce3d0bb7818c68499ce2194f56821c21da5fe5a12bfd
description: Create a named credential in Setup, and then use it with the Named Credential authentication method when you configure an external connection.
products:
  - Tableau Next
release: "264"
---
# Create a Named Credential for Tableau Next External Connections

Create a named credential in Setup, and then use it with the Named Credential authentication method when you configure an external connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54232e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54232e56 ">To view external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54232e56 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54232e56 ">To create, edit, or delete external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54232e56 ">Manage Named Credentials or Customize Applications</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54232e56 ">To connect data to Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54232e56 ">Tableau Unmetered Consumer or Tableau Next Consumer Self-Service permission set and
              Data Cloud User permission set</td>

          </tr>
        </tbody>
      </table>

Configure an external credential in Setup, assign the necessary permission sets, and have your external system's connection details ready.

1. From Setup, search for **Named Credentials**, and then [create a credential](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US) for your external system.
2. In Tableau Next, go to your data workspace and set up a new external connection.
3. For the Authentication Method, select **Named Credential**.
    
    ![Named Credential Usage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_named_credential_external_connection.png)
4. Choose the named credential that you created.
5. Click **Sign In** to complete the connection setup.