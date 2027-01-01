---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b1c0a434d7e6c19ec6637f9dbd995b81bf1401b263dba3bb072a72a80bfe585
title: Create a Real-Time Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_realtime_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_realtime_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f784fde9e891f52d2711079757b0f0c164b1328e230907b83a5b0519c41e4a7f
description: Create a real-time segment that completes on demand in milliseconds. To make the segment available in your real-time data graph, add the Segment ID and Timestamp fields from the segment membership DMO object to the real-time data graph. You can’t use a real-time segment with exclusion criteria and nested batch segments. You also can't use segment counts and manual publish with a real-time segment.
products:
  - Data 360
release: "264"
---
# Create a Real-Time Segment

Create a real-time segment that completes on demand in milliseconds. To make the segment available in your real-time data graph, add the Segment ID and Timestamp fields from the segment membership DMO object to the real-time data graph. You can’t use a real-time segment with exclusion criteria and nested batch segments. You also can't use segment counts and manual publish with a real-time segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d71863e63">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71863e63 ">To create a real-time segment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71863e63 ">
              <p>Permission set: </p><a name="c360_a_create_a_realtime_segment__ul_rgj_bx4_gfc"><!-- --></a>
              <ul id="c360_a_create_a_realtime_segment__ul_rgj_bx4_gfc">
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, click **Segments**.
2. Click **New**.
3. Select **Use a Visual Builder**.
4. Select **Real-Time Segment**, and click **Next**.
5. Enter the segment details.
    1. Select a data space.
    2. Give your segment a unique name that’s easily identifiable.
    3. Select the real-time data graph to build the segment on.
6. Click **Save**.

#### See Also

- [_Salesforce Help_: Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&release=264.0.0&type=5 "Before creating a data graph in Data 360, decide which existing data model object (DMO) to use as the primary DMO. The primary DMO determines which related objects you can include in the data graph.")