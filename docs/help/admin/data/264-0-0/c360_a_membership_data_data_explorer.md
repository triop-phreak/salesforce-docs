---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d7ad577b1f37f3add3e1157cd65d46898f50eae0bcd852e0a94cd38333ab996
title: View Segment Members in Data Explorer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_membership_data_data_explorer.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_membership_data_data_explorer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3707c2a44f517509729ffdcdb16a8da8f0ec0e98493031f8430f7a15ae92d293
description: After publishing your segment in Data 360, you can validate the segment membership in Data Explorer.
products:
  - Data 360
release: "264"
---
# View Segment Members in Data Explorer

After publishing your segment in Data 360, you can validate the segment membership in Data Explorer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d227864e67">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227864e67 ">To view data in Data Explorer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227864e67 ">
              <p>One of these permission sets:</p>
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

1. In Data Cloud, click **Data Explorer**.
2. From the Object dropdown list, select **Data Model Object**.
3. Select the DMO that you’re segmenting on (for example, Individual - Latest), and view your results.
    
    The segment membership doesn’t contain data until you publish the segment.
4. To view results for a specific segment, click the Filter icon and use the 15-character Segment Id.