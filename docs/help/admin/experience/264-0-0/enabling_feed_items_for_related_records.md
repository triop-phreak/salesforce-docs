---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 942d6c971507a6ecf997b67c8ae3d395d65f04983ff4a9100fc5a6451e90f3d2
title: Enable Feed Updates for Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/enabling_feed_items_for_related_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.enabling_feed_items_for_related_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f32aae141d2a627e3c30f731b2e35c1349f243d2a22eaeea87a212b3c666f13
description: Show feed updates on a record’s detail page whenever someone creates related records. Feed updates for related records let you track the creation of related records from the parent record.
products:
  - Experiences
release: "264"
---
# Enable Feed Updates for Related Records

Show feed updates on a record’s detail page whenever someone creates related records. Feed updates for related records let you track the creation of related records from the parent record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27935e88">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27935e88 ">To change feed tracking settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27935e88 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Feed Tracking and select **Feed Tracking**.
2. Click the object for which you want to enable feed updates for related records.
3. Click **All Related Objects**.
    
    If you don’t see this option, make sure that actions in the publisher are enabled. The All Related Objects option isn’t available for all objects.
4. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example If you enable feed updates for related records on accounts, the account feed includes:

- Feed updates for all activity on the account
- Feed updates announcing new related records

Records must be created via object-specific actions, from related lists on the record itself, or directly associated with the related record to appear in its Chatter feed. For example, if a task is created via a global action and isn't directly associated with a parent record via the Related To or Name fields, the task doesn't appear in the related record 's feed even if you update it and relate it to records afterward.

Enabling All Related Objects doesn’t retroactively add related records to feeds. Only newly created records that are related to the enabled object are included in its Chatter feed.

#### See Also

- [Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking_overview.htm&release=264.0.0&type=5 "Feed tracking detects changes to tracked record fields and posts them as updates in the What I Follow feed. Users who follow a record see those updates in their view of What I Follow, with one exception: Updates that users make themselves aren’t posted to What I Follow. Users can see those updates in their profile feeds.")
- [Action Types](https://help.salesforce.com/s/articleView?id=platform.actions_types.htm&language=en_US)