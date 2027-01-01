---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d555fdaf821dbb6fa41b82e04545f9932248747c1062cd0760f9dc32dea5e50
title: Preauthorize User App Access Through External Client App Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/preauth_user_app_access_through_eca.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.preauth_user_app_access_through_eca.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8067fa7e548ffefca3acadbe434794afe08c94e8e575e528bcc8216eb47f5784
description: Configure who can use your app by defining preauthorized users. When users who are preauthorized access the app, they can bypass the Allow or Deny permission window that pops up.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Preauthorize User App Access Through External Client App Policies

Configure who can use your app by defining preauthorized users. When users who are preauthorized access the app, they can bypass the Allow or Deny permission window that pops up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67814e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67814e49 ">To configure permitted users</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67814e49 ">View all External Client Apps, view their settings, and edit their policies</td>
          </tr>
        </tbody>
      </table>

After you turn on the setting Admin approved users are pre-authorized, only users with the associated profile or permission set can access the app without first authorizing it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note If you switch from All Users can self-authorize to Admin-approved users are preauthorized, anyone using the app loses access, unless a user’s permission authorizes the external client app specifically. If users have the Use Any API Client permission, they can access any external client app—even if its Permitted Users setting is set to Admin-approved users are preauthorized. Be careful when using the Use Any API Client permission. As the name implies, you’re giving up your control over authorization.

1. From Setup, in the Quick Find box, enter External Client Apps Manager, and then select **External Client Apps Manager**.
2. From the actions list for the external client app, select **Edit Policies**.
3. Under OAuth policies, from the **Permitted Users** dropdown, select **Admin approved users are pre-authorized**.
4. Confirm the change and save the policies.

After you turn on this option, manage access using [profiles and permission sets](https://help.salesforce.com/s/articleView?id=platform.security_data_access_mgmt.htm&language=en_US). Select the profile or permission set that should have access by editing the external client app policies or the OAuth policies.