---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e410f19ef9b50d9f911bf9c87bd85d34c3938a7e3e1b0cd91c4320cde8b063b4
title: Collaborate on Territory Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_chatter_collaborate.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_chatter_collaborate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abe09f78135a13329560b6bb00c1de43c07b76e2ad5c4c9261efa47a70f53114
description: Set up your team to communicate about model development using Chatter Feed Tracking for territory models. Your team can post and respond to comments, attach files, and get notifications when model states change or key fields are updated.
products:
  - Sales Cloud
release: "264"
---
# Collaborate on Territory Models

Set up your team to communicate about model development using Chatter Feed Tracking for territory models. Your team can post and respond to comments, attach files, and get notifications when model states change or key fields are updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25833e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25833e72 ">To enable Chatter Field Tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25833e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25833e72 ">To share a Chatter post on a territory model record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25833e72 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

After you enable and configure Chatter Feed Tracking, anyone with access to a territory model record can use Chatter to collaborate on that model. Users who follow the record get updates in their own Chatter feeds when tracked fields are updated.

1. Make sure that Chatter has been enabled.
2. From Setup, enter Feed Tracking in the Quick Find box, then select **Feed Tracking**.
3. Select the Territory Model object. Enable Feed Tracking, then select the territory model fields you want to track.
4. Click **Save**.
    
    The Chatter feed appears at the top of your organization’s territory model records.
5. Make sure to tell others who maintain territory models that they can now use Chatter to follow and collaborate on territory models directly from model records.

#### See Also

- [How Do Permissions for Territories Affect Feature and Data Access?](https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5 "Anticipate how permissions for Sales Territories affect administration and provide access to records and data.")
- [Customize Chatter Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking.htm&type=5&language=en_US)
- [Salesforce Chatter](https://help.salesforce.com/s/articleView?id=experience.collab_setting_up.htm&type=5&language=en_US)