---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2177c2db0d8928caa7c86cdc4a13569351f21c88ac8aed417020036656ddc499
title: Find Segments in Data Model Objects (DMOs)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_segments_in_audiences.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_segments_in_audiences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a77f6eea0f78686b1cf5bd0ccccdcf62b7a07d3ce26dfb71f3ee0c10c66b80d
description: After you create and activate segments to Data 360, you can find segments via the Query API or in Data 360.
products:
  - Data 360
release: "264"
---
# Find Segments in Data Model Objects (DMOs)

After you create and activate segments to Data 360, you can find segments via the Query API or in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d40585e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40585e72 ">To view Data Explorer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40585e72 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud User</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Navigate to the activation.
2. Click **Edit** and **Continue** to find the API Name of the Data 360 Object.
    
    Save the API Name somewhere you can find it again.
3. Go to **Data Explorer**.
4. Select **Data Model Object** as the object type.
5. Select the object that matches the API Name of the Data 360 Object you saved from your activation.

Segment columns are based on the attributes selected when creating your activation.

#### See Also

- [_Salesforce Developer_: Retrieve Data with Query V1](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-query.html)