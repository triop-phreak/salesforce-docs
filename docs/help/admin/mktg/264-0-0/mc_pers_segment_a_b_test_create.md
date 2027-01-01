---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc3d682ce7b811ab84cd06afb4ffe03134edd8634eeb32d9f6f539a02d103356
title: Create an A/B Test Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_a_b_test_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_a_b_test_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1f43dd593d6a1cf8ab56460640377de8f295a58fd879a5fbe579efd21005098
description: Create an A/B test segment to ensure a user falls into a specific segment across multiple campaigns. For example, you can also use an A/B test segment to split campaign traffic into intervals, such as halves, thirds, or quarters.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create an A/B Test Segment

Create an A/B test segment to ensure a user falls into a specific segment across multiple campaigns. For example, you can also use an A/B test segment to split campaign traffic into intervals, such as halves, thirds, or quarters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9685e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9685e38 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9685e38 ">A role with Segments Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. In the **Audiences** section of the main navigation, select **User Segments** | **User Segments**.
2. Click **New Segment**.
3. Enter a **Segment Name** that describes its purpose.
4. Select **Campaigns** from the **Select Category** dropdown.
5. Select **A/B Test Segment** from the **Select Campaigns Rule** dropdown.
6. Enter the percentages for the **Total population** range fields. See [A/B Test Intervals](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_a_b_test_interval.htm&release=264.0.0&type=5 "Learn how A/B test segments can split campaign traffic into intervals, such as halves, thirds, and quarters.") for more information.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The upper limit for the segment’s range isn’t inclusive. So, a segment with a range of 0–25% includes only users that are grouped between 0% and 25%, and not the users in the 25% group.
7. Click **Save**.