---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87d3fc2b44874072804349347632d7139a916a415e101bf80909ab96bb49c879
title: Follow Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/collab_following_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.collab_following_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7644ce9fa9377023bc11f4bdb35e1bfed8cdaf476ccd76a6a6e419317bb2838
description: Follow records to see updates in your feed, including field changes, posts, tasks, and comments.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Follow Records

Follow records to see updates in your feed, including field changes, posts, tasks, and comments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19318e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19318e83 ">To view a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19318e83 ">Read on the record</td>

          </tr>
        </tbody>
      </table>

The field changes that you see in your feed depend on the fields that your administrator has configured for feed tracking. Updates to encrypted custom fields don't appear in feeds.

To follow a record, click **Follow** on the record page. If the **Follow** button has a ![Plus sigh on Follow button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/help_collab_follow_plus.png) in front of it, you have more options. Click the button to see options for following the record and for adding it to a new or existing stream. To follow the record from the menu, click **What I Follow**.

![Options on a Follow menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/help_collab_streams_addfromrecord.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note You can find streams in Lightning Experience on the Chatter page.

To automatically follow the records that you create, here’s what you do:

1. Click your profile avatar at the top of the page, and select **Settings**.
2. Enter My Feeds in the Quick Find box, and select **My Feeds**.
3. Select **Automatically follow records I create**.
    
    You can auto-follow the records that you create, but you can’t auto-follow tasks, events, or dashboards.

When you follow a record, you see updates to the record in your feed. When you create a child record, the owner of the parent record becomes the owner of the child record by default. But, despite your **Automatically follow** setting, you don’t automatically follow the child record. Follow the child record explicitly, even when you’re the owner of the parent record.

You can follow a maximum combined total of 500 people, topics, and records. To see how many items you’re following, view the Following list on your profile. In Lightning Experience, only the people who you follow and who are following you appear on your profile.

To stop following a record on the record page, mouse over the **Following** label. In Salesforce Classic, click ![blue X button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/eop_following_on.png). In Lightning Experience, what you see depends on whether streams are enabled. If streams are enabled, click **Following** and deselect **What I Follow**. If streams aren’t enabled, when you mouse over Following, you see **Unfollow**. Click **Unfollow**.