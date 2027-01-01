---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccab6532758cd0479709de8ffc6d07efbd386afd6ff47018df6f56410b9eb904
title: Set Up Virtual Calls For Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_video_call_user_perm_to_srvc_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_video_call_user_perm_to_srvc_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec0dcc94a51c955b6bf144d97a46ed70c1e7b0261e55bf1c7a55e12000eaee77
description: Assign permission sets and connect and configure Amazon Chime for Virtual Calls.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Virtual Calls For Salesforce Scheduler

Assign permission sets and connect and configure Amazon Chime for Virtual Calls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56945e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e66 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e66 ">To assign a permission set license:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56945e66 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note You can't add guest users to a Chime meeting for a service appointment that an authenticated user booked.

1. Assign Video Call User Permission to Service Resources
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **Salesforce Scheduler**.
    3. On the permission set overview page, under System, click **System Permissions**.
    4. Click **Edit**.
    5. To assign the permission, select **Video Calls User**.
    6. Save your changes.
2. Enable Virtual Calls.
    
    See [Enable Virtual Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_enable.htm&type=5&language=en_US).
3. Use your own Amazon Account to set up Virtual Calls.
    
    See [Amazon Account Requirements](https://help.salesforce.com/s/articleView?id=ind.video_call_bring_your_own_amazon_account.htm&type=5&language=en_US).
4. Create a connected app to link Amazon and Salesforce.
    
    See [Connect Amazon to Salesforce](https://help.salesforce.com/s/articleView?id=ind.video_call_connect_amazon_to_salesforce.htm&type=5&language=en_US).
5. Configure Amazon Web Services (AWS) Chime SDK to enable the video platform.
    
    See [Configure External Video Service](https://help.salesforce.com/s/articleView?id=ind.video_call_configure_external_video_service.htm&type=5&language=en_US).
6. Create a named credential for for Virtual Calls.
    
    See [Create a Named Credential for Virtual Calls](https://help.salesforce.com/s/articleView?id=ind.video_call_create_a_named_credential.htm&type=5&language=en_US).