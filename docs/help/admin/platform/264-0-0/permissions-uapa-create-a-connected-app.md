---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a42dd80a499ba0d46cd6671fcc00ed7d7439ad9c9e0e61240ac839a75a51db3
title: Create a Connected App for the Tooling API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/permissions-uapa-create-a-connected-app.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.permissions-uapa-create-a-connected-app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 880615e031600aede0fe59c8b988cfc60ba029c4cba58380008b2e14045e0862
description: Create a new connected app for the User Access and Permissions Assistant.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Create a Connected App for the Tooling API

Create a new connected app for the User Access and Permissions Assistant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54921e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54921e56 ">To create connected apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54921e56 ">Customize Application AND either Modify All Data OR Manage Connected
              Apps</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

1. From Setup, enter External Client Apps in the Quick Find box, then select **Settings** in the External Client App section.
2. Click **New Connected App**.
3. Complete the required fields for Connected App.
4. Select **Enable OAuth Settings**.
    1. For Callback URL, temporarily enter https://login.salesforce.com. You change this URL in a later task.
    2. For Selected OAuth Scopes, add: Full access (full) and Perform requests at any time (refresh\_token, offline\_access).
5. Save your changes.
6. Click **Manage Consumer Details**.

Have the Consumer Key and Consumer Secret values ready for creating an authentication provider, then continue to [Create an Authentication Provider for the Tooling API](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_create_auth_provider.htm&release=264.0.0&type=5 "Create an authentication provider to facilitate authentication with Salesforce.").