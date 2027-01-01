---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15adaf08ed8bd4e7e76fc9755b992cc326c0d6d5601c6602c5544de3e9f01ef7
title: Update the Callback URL in the Connected App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_update_callback_URL.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_update_callback_URL.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cafa47388537d61e036e56385bf9496961d12dfc9ba4ed424cb3975b23c7dc7f
description: Update the value of the callback URL in the connected app to use the value from the authentication provider.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Update the Callback URL in the Connected App

Update the value of the callback URL in the connected app to use the value from the authentication provider.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15309e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15309e56 ">To modify connected apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15309e56 ">Customize Application AND either Modify All Data OR Manage Connected Apps</td>

          </tr>
        </tbody>
      </table>

To complete this task, you need the value of the callback URL in the authentication provider created in the [Create an Authentication Provider for the Tooling API](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_create_auth_provider.htm&release=264.0.0&type=5 "Create an authentication provider to facilitate authentication with Salesforce.") task.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

When you created the connected app in the [Create a Connected App for the Tooling API](https://help.salesforce.com/s/articleView?id=platform.permissions-uapa-create-a-connected-app.htm&release=264.0.0&type=5 "Create a new connected app for the User Access and Permissions Assistant.") task, the value of the callback URL was a placeholder. To use the correct value, you update it in this step.

1. In Setup, in the Quick Find box, enter Apps, and then select **App Manager**.
2. In the entry for the connected app that you created, select **View** from the dropdown on the far right.
3. Click **Edit**.
4. To create an authentication provider, update the callback URL to use the value from the previous task.
5. Save your changes.

Continue to [Create a Named Credential for the Tooling API](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_create_a_named_credential.htm&release=264.0.0&type=5 "To work correctly, the credential that you create must have the API name Tooling_API_Credential.").