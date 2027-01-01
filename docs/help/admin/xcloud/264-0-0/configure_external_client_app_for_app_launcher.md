---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 753b7a85500174bae7fb98c401fbd088a1e751e89082740b2936e99aaf2e52c8
title: Configure an External Client App to Show in the App Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/configure_external_client_app_for_app_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_for_app_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07019c0f1aca72d83a04b5283ed101997e40e6f3bed426565a96bf3e20ee1b72
description: To configure your external client app so that it shows up in App Launcher, mark it as visible in the App Menu page in Setup.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Configure an External Client App to Show in the App Launcher

To configure your external client app so that it shows up in App Launcher, mark it as visible in the App Menu page in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51541e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51541e49 ">To configure the start URL (if necessary)</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51541e49 ">View all External Client Apps, view their settings, and edit their policies</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note Even if the external client app is configured properly, it shows up only for the users who are authorized to see it.

1. From Setup, in the Quick Find box, enter External Client Apps Manager, and then select **External Client Apps Manager**.
2. Select the external client app to add to the App Launcher.
3. If the developer of the external client app didn’t configure a start URL, set one now. Only external client apps configured with a start URL can be made visible in App Launcher.
    - To configure an external client app that uses an OAuth plugin, set the start URL as part of the [Set Up OAuth Flows](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps_oauth_flow_config.htm&release=264.0.0&type=5 "External Client Apps support several OAuth flows. These flows allow the third-party application to access protected resources on Salesforce.").
    - To configure an external client app that doesn't use an OAuth plugin, [set the start URL as a custom start page](https://help.salesforce.com/s/articleView?id=xcloud.manage_eca_start_url.htm&release=264.0.0&type=5 "A start URL defines the page where users end up when they run an external client app. The admin of an external client app sets an OAuth-specific start URL or a custom start URL from the Policies tab of the External Client App Manager.").
4. If the external client app uses an OAuth plugin, configure the OAuth policy for the external client app.
    - To make the external client app visible to all users, set the OAuth policy to **All users may self-authorize**.
    - To control the visibility of the external client app, change the OAuth policy to **Admin-approved users are pre-authorized** and specify which profiles and permission sets are authorized to see the app.
5. Save the external client app.
6. From Setup, in the Quick Find box, enter App Menu, and then select **App Menu**.
7. Locate the external client app in the list, and then select **Visible in App Launcher**.