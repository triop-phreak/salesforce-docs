---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b977a43999d0fd438f3dd24447e048d2523706b9645e57705f58187c58eef60d
title: Create a Hotel Rules Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_hotel_gear_hotel_rule_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_hotel_rule_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04f4711f29483f9c3824c78dcc53cd2d31b0fe10d81eff5a15029e3ad871efc4
description: Build segments using hotel rules. Segment customers based on such factors as travel party size, booking status, the number of nights someone stays over a time range, or the add-ons the customer purchased. Use the Hotel rules segment for campaign targeting in mobile or email campaigns.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Hotel Rules Segment

Build segments using hotel rules. Segment customers based on such factors as travel party size, booking status, the number of nights someone stays over a time range, or the add-ons the customer purchased. Use the Hotel rules segment for campaign targeting in mobile or email campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93716e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93716e38 ">To create segments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93716e38 ">A role with Campaign Author or Segment Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

An administrator must install the Hotel Gear on the dataset that you use to build the segment.

1. From the main navigation, select **User Segments** | **User Segments**.
2. Click **New Segment**.
3. From the **Select Category** dropdown, choose **Gears**.
4. From the **Select Rule** dropdown, choose **Hotel**.
5. Select the Hotel rule you want to add.
6. Complete the configuration options.
7. Add additional rules.
8. Save your work.

#### See Also

- [Create a Segment for Marketing Cloud Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_create.htm&release=264.0.0&type=5 "A segment is a real-time grouping of users, or accounts, based on criteria you define using a set of segment categories and rules.")