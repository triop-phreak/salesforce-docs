---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a035c062a35116cfb9b328cb0b571289dd7f1935a4da48ab89f1819c8faa53d2
title: Manage Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/manage_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.manage_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c361a830b6906b99ab9cd8c199d2d2650f3d5ed340bb05ef27271a0cbfc809a
description: View the details of a saved connection, edit a connection to change the authentication settings required to connect to an external system, or delete a connection.
products:
  - Industry Solutions
  - MuleSoft
release: "264"
---
# Manage Connection

View the details of a saved connection, edit a connection to change the authentication settings required to connect to an external system, or delete a connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d354e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d354e54 ">To delete an integration instance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d354e54 ">
              <p>Salesforce Administrator
                profile</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **MuleSoft Direct**.
2. On the MuleSoft Direct Setup page, in the Connections area, from the list of saved connections, click a connection name to view the details.
3. To edit a connection settings:
    1. From the down arrow of a connection, select **Edit**.
    2. On the Edit connection configuration window, click **Next**.
        
        If the connection is used by multiple apps, editing the connection configuration impacts all the associated apps.
    3. Make changes to the properties, and then save your changes.
4. To delete a connection, click the down arrow of the connection, and select **Delete**.
    
    You can delete a connection only when it’s not used by any integration app.