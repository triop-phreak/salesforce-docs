---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e239f2ce2734d9f5d4e16ce8f3d99d423328bafdf32df529a60013e7f4d756d6
title: Monitor Buyer Engagement Agent Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_agent_buyer_engagement_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_agent_buyer_engagement_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 360f5a05f32255041feb3e7835975d70d7d93ef5033149eb02892dd59e9c2783
description: Give your marketing teams access to Buyer Engagement agent metrics and insights. Install a template, set dashboard visibility, and assign permissions.
products:
  - Marketing
release: "264"
---
# Monitor Buyer Engagement Agent Performance

Give your marketing teams access to Buyer Engagement agent metrics and insights. Install a template, set dashboard visibility, and assign permissions.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9985e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9985e47 ">To configure and customize the Salesforce org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9985e47 ">System Administrator profile AND Data Cloud Architect AND Marketing Cloud Admin
              permission sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9985e47 ">To set up and access Buyer Engagement agent data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9985e47 ">Manage Customer Engagement Agent</td>

          </tr>
        </tbody>
      </table>

Before you set up Buyer Engagement agent monitoring, turn on the Buyer Engagement template and create an agent. See [Set Up a Buyer Engagement Agent](https://help.salesforce.com/s/articleView?id=mktg.mktg_agent_buyer_engagement.htm&language=en_US).

To set up monitoring, install a template, configure dashboard visibility, and assign permissions.

1. Install the semantic data model and analytics app template.
    1. From Setup, in the Quick Find box, enter Intelligent Apps, and then select **Intelligent Apps**.
    2. In the **Semantic Model** section, install the C360 Semantic Model.
    3. In the Quick Find box, enter Templated Apps, and then select **Templates**.
    4. Select **Create App** to install the Buyer Engagement Agent Analytics template.
2. Show agent conversation data.
    1. From Setup, in the Quick Find box, enter Omni-Channel, and then select **Supervisor Settings**.
    2. Select **Command Center for Service V2**.
3. Make Buyer Engagement agent sales and engagement data visible to your users.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select a profile, such as System Administrator.
    3. In the **Tab Settings** section, set **Command Center for Sales** to **Default On**.
    4. Save your changes.
4. Give your users access to Buyer Engagement agent metrics.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click the **Manage Customer Engagement Agent** permission set.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Assign the permission set to users.

To access Buyer Engagement agent metrics and activity, go to the App Launcher and search for Buyer Engagement Dashboard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Email messaging sessions end after two hours of idle time only on the **Live Conversations** tab. After conversations end, email reply data doesn't appear until the next reply.