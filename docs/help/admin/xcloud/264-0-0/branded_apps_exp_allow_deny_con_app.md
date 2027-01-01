---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d711084cda63ae7637ca5639b0e5ac3a9df32af631a1355641b01605d45eba0b
title: Pre-Authorize User App Access Through External Client App Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_allow_deny_con_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_allow_deny_con_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03781285f8fbeb43f041f6c354f3536f07ac7f7f46e3553fef853fe8638db522
description: Configure who can use your app by defining which users are pre-authorized. Users who are pre-authorized can bypass the Allow or Deny permission pop-up when accessing the app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Pre-Authorize User App Access Through External Client App Policies

Configure who can use your app by defining which users are pre-authorized. Users who are pre-authorized can bypass the Allow or Deny permission pop-up when accessing the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23104e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23104e87 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23104e87 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23104e87 ">To configure permitted users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23104e87 ">View all External Client Apps, view their settings, and edit their
              policies</td>

          </tr>
        </tbody>
      </table>

Admin approved users who are pre-authorized allows only users with the associated profile or permission set to access the app without first authorizing it. After selecting this option, manage profiles for the app by editing each profile’s External Client App Access list. Or manage permission sets for the app by editing each permission set’s External Client App list.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_warning.png)

Warning If you switch from All Users may self-authorize to Admin-approved users are pre-authorized, anyone using the app loses access, unless a user’s permission authorizes the external client app specifically. In addition, if users have the Use Any API Client permission, they can access any external client app—even if its Permitted Users setting is set to Admin-approved users are pre-authorized. Be careful when using the Use Any API Client permission. As the name implies, you’re giving up your control over authorization.

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. In the External Client App Settings tab, select **Policy Configuration** for your app and click **Edit**.
3. Under OAuth policies, click the **Permitted Users** dropdown and select **Admin approved users are pre-authorized**.
4. Click **Save**.