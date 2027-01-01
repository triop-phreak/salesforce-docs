---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a723741aff950b10aaf45f906a9c279b8e1720f8714a39bbb4ccc3e1e630ce80
title: Subscribe to Syndication Feeds for Ideas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/ideas_feeds.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.ideas_feeds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9c27f79dc0e25fb710d080877fe51bbd75124a471049d0fb2c6e99f3bc7b068
description: Syndication feeds enable users to subscribe to changes in Ideas and receive updates in external news readers.
products:
  - Service Cloud
release: "264"
---
# Subscribe to Syndication Feeds for Ideas

Syndication feeds enable users to subscribe to changes in Ideas and receive updates in external news readers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24951e57">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24951e57 ">To view the Ideas tab:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24951e57 ">Read on ideas </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24951e57 ">To view and vote for ideas:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24951e57 ">Read on ideas</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24951e57 ">To create ideas and add comments to ideas:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24951e57 ">Create on ideas</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24951e57 ">To edit ideas and edit comments on ideas:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24951e57 ">Edit on ideas</td>

        </tr>
      </tbody>
    </table>

For users to be able to subscribe to Ideas syndication feeds, the following prerequisites are necessary:

- Ideas must be exposed publicly using Salesforce Sites.
- The Categories field must be enabled in Ideas. This field is enabled by default for some organizations.

To subscribe to a syndication feed, click the feeds icon on the following Ideas pages:

- Popular Ideas subtab
- Recent Ideas subtab
- Top All-Time subtab
- Comments subtab
    
    This feed lists comments separately even when they belong to the same idea. Conversely, the Comments subtab groups comments for a single idea together. The Comments subtab shows only the number of recent comments for that idea.
- Recent Activity page
    
    To subscribe to a feed with all the comments posted by a specific member, click the member's name below any of their ideas or comments. Then click the feeds icon on the member's Recent Activity page. When you subscribe to another member's Recent Activity feed, the feed includes recent comments from only that member and no other user.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Child ideas (ideas that have been merged with a parent idea) aren’t included in any feeds. Only parent ideas are included.

#### See Also

- [Understand and Work with Ideas](https://help.salesforce.com/s/articleView?id=service.ideas_about.htm&release=264.0.0&type=5 "The Ideas feature serves communities of users who post, vote for, and comment on ideas. An Ideas community provides an online, transparent way for you to attract, manage, and showcase innovation.")