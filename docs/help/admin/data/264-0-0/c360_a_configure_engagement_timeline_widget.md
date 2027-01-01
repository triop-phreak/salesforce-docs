---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6fba47c4b6ff6bd0b9b0f7e3abb7ed84b3a180143d4f861b342b8c6e366ae4c
title: Configure the Data 360 Engagement Timeline Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_configure_engagement_timeline_widget.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_configure_engagement_timeline_widget.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd1faa4645fd1ebd7c8eeaf8c3d2418d7b0221be2b041fba0f73ef18155bb7b9
description: The Data 360 engagement timeline widget shows engagement data in a chronological format on Account, Contact, Lead, and Person Account records. Configure up to 10 types of engagements at once, and your users can sort them newest or oldest first.
products:
  - Data 360
release: "264"
---
# Configure the Data 360 Engagement Timeline Widget

The Data 360 engagement timeline widget shows engagement data in a chronological format on Account, Contact, Lead, and Person Account records. Configure up to 10 types of engagements at once, and your users can sort them newest or oldest first.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Data 360 <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d115382e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115382e74 ">To configure the Data 360 engagement timeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115382e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you configure the widget, enable Data 360. To view the timeline after it's configured, your users need a Data 360 license and access to the configured data space. This configuration does not support control-by-parent. Users must have explicit object-level access to the engagement objects to view records.

You configure the Data 360 engagement timeline on a record page in the Lightning App Builder.

1. Go to an Account, Contact, Lead, or Person Account record. From the gear icon menu, select **Edit Page**.
2. Drag the Data 360 engagement timeline widget to where you want it on the page.
3. From the **Timeline** dropdown menu, select **Create with Unified Profile**.
4. For **Timeline Name**, enter a name.
    
    The widget shows this name.
5. For **Match On Field**, select the field that matches engagement records.
6. For **Data Space**, select a data space.
7. For **Unified Profile Object**, select a unified profile object.
8. For **Engagement Data**, click **Add Object**.
    
    You can configure up to 10 types of engagement objects. Repeat steps 9–16 for each engagement object type that you add.
9. For **Engagement Object**, select the type of engagement object to configure.
10. For **Show Icon**, select the icon for this engagement object type.
11. For **Profile Relationship**, select the engagement-to-profile relationship.
12. For **Title Field**, select the field to show as the engagement's title.
13. For **Subtitle Field**, select the field to show as the engagement's subtitle.
14. For **Timestamp**, select the timestamp that orders the engagements.
15. For **Details Fields**, select any additional fields to show for each engagement.
16. To filter the engagement data for this engagement object, add up to two filters. For each filter, select the field to filter on and the filter operator, and then enter the filter value.
17. Click **Done**.
18. In the upper-right corner of the page, click **Save**.
19. To return from the Lightning App Builder, click the back arrow in the upper-left corner of the page.