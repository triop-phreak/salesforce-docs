---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a8c2ea7fb5e913071a0e4b07fd9206c9eb03417b394c3543c745e938b58b11c
title: Set User Authentication for the Tooling API Credential
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_set_user_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_set_user_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2d8895bd86b3fe8ce4970ec1d141b54be3f91c90fb903d78a1fc463edbd11ea
description: Set your user account to use the Tooling API Named Credential for authentication.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Set User Authentication for the Tooling API Credential

Set your user account to use the Tooling API Named Credential for authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27645e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27645e56 ">To store authentication settings for a named credential:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27645e56 ">The named credential enabled under Named Credential Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27645e56 ">To edit another user's authentication settings for external systems:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27645e56 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. In the upper right corner, access your personal settings.
    1. In Lightning, click your image.
    2. In Classic, click the down arrow next to your name, and select **Setup**.
2. In the Quick Find box, enter Authentication, and then select **Authentication Settings for External Systems**.
3. Click **New**.
4. Complete the fields.
    1. External System Definition: Named Credential
    2. Named Credential: Tooling API Credential
    3. User: Select your username.
    4. Authentication Protocol: OAuth 2.0
    5. Select **Start Authentication Flow on Save**
5. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_example.png)

Example

**Example of Authentication Settings for External Systems**

![Example of Authentication Settings for External Systems](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/uapa-set-user-authentication.png)