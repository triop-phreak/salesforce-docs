---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d9128b6d022b44e0ef024e8909f5601f27b2e7cd1f5f7451c225ef674153c65
title: Set Policy Configurations for External Client Apps in Mobile Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_policy_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_policy_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c60ce884a99b793d3694ce25359fbf442ae5e59b7d044c9284d530df30302d78
description: Policy configurations for your external client apps include lock screen policies, OAuth policies, and any custom attributes you want to add to your app. Policy configurations apply to the deployed version of the ECA. You can change policy configurations without creating a new ECA version. Policy changes take effect immediately. You don't need to redeploy or create a new ECA version. You can change a policy in a sandbox to test it, then make the same change in production.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Set Policy Configurations for External Client Apps in Mobile Publisher

Policy configurations for your external client apps include lock screen policies, OAuth policies, and any custom attributes you want to add to your app. Policy configurations apply to the deployed version of the ECA. You can change policy configurations without creating a new ECA version. Policy changes take effect immediately. You don't need to redeploy or create a new ECA version. You can change a policy in a sandbox to test it, then make the same change in production.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19529e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19529e89 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19529e89 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19529e89 ">To configure permitted users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19529e89 ">View all External Client Apps, view their settings, and edit their policies</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher.**
2. In the External Client App Settings tab, select **Policy Configuration** for your app and click **Edit**.
3. Click **Policy Configuration** from the Actions column to see and edit the app’s push notification policies, lock screen policies, OAuth policies, and custom attributes.

OAuth scopes are managed automatically. You don't configure them. You can set policies like Permitted Users and refresh token behavior, but the scopes themselves are handled for you.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note You don't adjust OAuth scopes in a sandbox, since they're managed automatically.The only changes you can make to an ECA after deployment are to the policy configurations. To edit policy configurations for a sandbox environment, you must log into that specific sandbox org and make the changes there. This allows you to test policy changes without affecting production.

How the ECA and its policies reach a sandbox    
| How the ECA reaches the sandbox | ECA version copies? | Policies copy? | You must redo manually |
| --- | --- | --- | --- |
| New sandbox created after prod deploy | Yes | Yes | NA |
| Existing sandbox refreshed after prod deploy | Yes | Yes (refresh copies policies) | NA |
| Metadata deploy via Mobile Publisher | Yes | No | Re-apply policies in the sandbox |

- **[Pre-Authorize User App Access Through External Client App Policies](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_allow_deny_con_app.htm&release=264.0.0&type=5)**  
    Configure who can use your app by defining which users are pre-authorized. Users who are pre-authorized can bypass the Allow or Deny permission pop-up when accessing the app.