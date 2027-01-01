---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb9ce0f06aa176767497552c9bf88109c1b9ead155b76aaef56cd879268884b5
title: Update a Shift Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_update_shift_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_update_shift_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5c5dfa02f0d9cc2b4541ae4d783d9c83f9d64c6c3ff29e5bffcad1e8c0d1325
description: Make real-time updates to shift segments on the Shifts tab. In Workforce Management, you can also update shift segments in the Intraday Management dashboard.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Update a Shift Segment

Make real-time updates to shift segments on the Shifts tab. In Workforce Management, you can also update shift segments in the Intraday Management dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

**User Permissions Needed**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To view, create, and edit shifts and shift segments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Shift Scheduling Planner</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Workforce Engagement Planner</p>
            </td>

          </tr>
        </tbody>
      </table>

A shift segment's start and end time must occur within the start and end time of its associated shift. For example, you can't add a shift segment that ends at 5 PM to a shift that ends at 3 PM.

You can't overlap shift segments. For example, if your first segment starts at 9 AM on Monday and ends at 10 AM on Monday, your next shift segment can't start until 10 AM that same Monday. To replace an existing shift segment, delete it before you create the new one.

Your can always update shift segments in the shifts tab. If you use Intraday Management in Workforce Management, you can also update shift segments from the Team Management View.

**Update Shifts from the Shifts Tab**

1. From the App Launcher, find and select **Shifts**.
2. Click to open a shift.
3. From the Related section, scroll to the Shift Segments related list.
4. To the right of the shift segment, click the dropdown menu, and select **Edit**.
5. Make your changes.
6. Save your changes.

**Update Shifts from the Intraday Management Tab**

1. From the App Launcher, find and select **Intraday Management**.
2. Refresh the data in your Intraday Management dashboard, if needed.
3. From the Team Management View, click a shift segment.
4. Make your changes.
5. Save your changes.
6. After adjusting an support rep's shift or shift segment, the Team Management View updates automatically. Manually refresh the Data Graph View to see it reflected there. The support rep assigned to the shift is emailed about the change.