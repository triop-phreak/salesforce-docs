---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32347f03b756c8624cabeb481535a8ea43474a35fa47e9b3f1aa5262be38ed1e
title: Delete Visitor Records to Restore Paused Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_delete_visitor_records_to_restore_paused_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_delete_visitor_records_to_restore_paused_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff644d383a7800502a5cf3d1b70399c6eea12c0ee9496f5dd24844e7f0b2de7b
description: A prospect is paused when their activity level is high enough to impact Account Engagement performance, including prospects used for testing. You can restore a prospect by permanently deleting their visitor records. A paused prospect is restored when they have fewer than 1,000 visitor records.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Delete Visitor Records to Restore Paused Prospects

A prospect is paused when their activity level is high enough to impact Account Engagement performance, including prospects used for testing. You can restore a prospect by permanently deleting their visitor records. A paused prospect is restored when they have fewer than 1,000 visitor records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53251e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53251e56 ">To permanently delete prospect visitor records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53251e56 ">Administrator Role</td>

          </tr>
        </tbody>
      </table>

Keep these guidelines in mind when you delete prospect visitor records.

- You can delete visitor records only when the prospect is paused.
- You can’t restore deleted visitor records.
- Deleting a prospect’s visitor records doesn’t guarantee that the prospect won’t be paused again in the future. If the prospect exhibits enough bot-like activity, they’re paused again. If a prospect continues to be paused, we recommend removing the prospect record entirely.

#### See Also

- [Prospects with Paused Activity Tracking](https://help.salesforce.com/s/articleView?id=mktg.pardot_paused_prospects.htm&release=264.0.0&type=5 "When a prospect is paused due to bot-like activity, an icon appears next to their name on the prospect table, and an error appears on their prospect record. Paused prospects aren't eligible for automations, including dynamic lists.")
- [Converting Visitors to Prospects](https://help.salesforce.com/s/articleView?id=mktg.pardot_converting_visitors_to_prospects.htm&release=264.0.0&type=5 "A prospect is a visitor with a known email address. Account Engagement tracks visitors and converts them to prospects when an email address can be assigned, which typically happens via a form submit.")

## Manually Delete Excessive Visitor Records

1. On a paused prospect record or on the prospect Visitors tab, click **Tools** and select **Delete Visitor Records**.
2. Confirm the deletion is permanent, and click **Next**.
3. Delete the visitor records created before the recommended date or choose a date, and then click **Next**.
    
    The Prospect Status, Visitor Records to be Deleted, and Visitor Records Not Deleted fields dynamically adjust based on the date chosen. A paused prospect is restored when they have fewer than 1,000 visitor records.
4. Confirm the deletion, and click **Delete**.
5. When the deletion process starts, click **Done**.

Review the visitor deletion confirmation emails to ensure that enough visitor records were deleted to restore the paused prospect.

## Automatically Delete Excessive Visitor Records

1. Open the settings for your business unit.
    - In Account Engagement, click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_settings_icon.png) and then select **Settings**.
    - In the Lightning app, select **Account Engagement Settings**.
2. Click **Edit**, select **Visitor Importance Time Frame**, and choose the date range after which visitor records are automatically deleted.
3. Enable **After the Visitor Importance Time Frame lapses, automatically delete all visitor records for prospects that show bot-like activities or are paused.**
    
    The Visitor Importance Time Frame also determines when [stale, unconverted visitors](https://help.salesforce.com/s/articleView?id=mktg.mcae_automatically_remove_unconverted_visitor_records.htm&language=en_US) are deleted.