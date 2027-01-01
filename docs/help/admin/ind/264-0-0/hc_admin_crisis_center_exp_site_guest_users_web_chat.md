---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 392f0c19d87e441d717eeacf177c398edd5bb921d6f9f595f62115b2962ea823
title: Set Up an Experience Site for Guest Users to Use Web Chat
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_crisis_center_exp_site_guest_users_web_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_crisis_center_exp_site_guest_users_web_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25a148d58f17f8d6cce60ec7593113b9800e757c4645a9de74e6424d1078bfb1
description: Set up an Experience site and deploy Enhanced Web Chat to your site so that guest users can chat with crisis center counselors.
products:
  - Health
release: "264"
---
# Set Up an Experience Site for Guest Users to Use Web Chat

Set up an Experience site and deploy Enhanced Web Chat to your site so that guest users can chat with crisis center counselors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d217870e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217870e66 ">To use Crisis Support Center Management objects in an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217870e66 ">Crisis Support Center Management for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

Enable Digital Experiences to build Experience Cloud sites. Complete the steps to set up Enhanced Web Chat.

1. Build your Experience site.
    1. From Setup, under Digital Experiences, click **All Sites**.
    2. Click **New**.
    3. Select a template or build your own site.
    4. Enter a name and URL for your site and click **Create**.
2. Make your site publicly available.
    1. On the Workspaces page, click **Builder**.
    2. Click **Settings**, then **General**.
    3. To enable public access, select **Guest users can see and interact with the site without logging in**.
3. Create an [embedded service deployment](https://help.salesforce.com/s/articleView?id=service.miaw_configure_web_deployment_1.htm&type=5&language=en_US). You need this deployment when you configure the properties of the Embedded Messaging component.
4. To enable Enhanced Web Chat, [add the Embedded Messaging component](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_experience_builder.htm&type=5&language=en_US) to your Experience site.
5. Publish and activate your site.

#### See Also

- [_Salesforce Help_: Experience Cloud Setup Checklist](https://help.salesforce.com/s/articleView?id=ind.admin_community_tips.htm&type=5&language=en_US)