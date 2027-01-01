---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67ef8c8070059f560fe9c022050b2844c2c2a75802e1273e8f242ec376f0b3e3
title: Create a Permission Set to Use the Named Credential
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_create_a_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_create_a_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d7b47e0f287f9e9b68fb5ace893dd5c9aa21e90b410e1009dd99e247b4912ad
description: Create a custom permission set to enable users to use the Tooling API for the User Access and Permissions Assistant. You can assign this permission set to any users who use the app.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create a Permission Set to Use the Named Credential

Create a custom permission set to enable users to use the Tooling API for the User Access and Permissions Assistant. You can assign this permission set to any users who use the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65053e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65053e56 ">To create permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65053e56 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Before you complete this task, complete the [Create a Connected App for the Tooling API](https://help.salesforce.com/s/articleView?id=platform.permissions-uapa-create-a-connected-app.htm&release=264.0.0&type=5 "Create a new connected app for the User Access and Permissions Assistant.") and [Create a Named Credential for the Tooling API](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_create_a_named_credential.htm&release=264.0.0&type=5 "To work correctly, the credential that you create must have the API name Tooling_API_Credential.") tasks.

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Click **New**.
3. Enter a label and API name, and then save.
4. On the page for your new permission set, select Named Credential Access.
5. Click **Edit**.
6. Select Tooling\_API\_Credential, and add it to the Enabled Named Credentials.
7. Save your changes.
8. Navigate to the permission set page, and then select Assigned Connected Apps.
9. Click **Edit**.
10. Select the connected app that you created previously, and add it to Enabled Connected Apps.
11. Save your changes.

You're now ready to install the app! Continue to [Download the App from Appexchange](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_download_the_app.htm&release=264.0.0&type=5 "Download the User Access and Permissions Assistant from AppExchange.").