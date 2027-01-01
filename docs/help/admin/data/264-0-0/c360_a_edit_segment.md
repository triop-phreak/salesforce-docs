---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46d708b5ca0921bc709783fbc76091494c7efc997dd524c943e1390b3c81ce79
title: Edit a Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc2cebf6b3410aae47d8aef20f7800207d175165e00f6cd0ad2b953a36265728
description: After you create a segment in Data 360, you can edit its rules or properties to provide updates or change the purpose. Changing the segment name doesn’t change the segment API name.
products:
  - Data 360
release: "264"
---
# Edit a Segment

After you create a segment in Data 360, you can edit its rules or properties to provide updates or change the purpose. Changing the segment name doesn’t change the segment API name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d106493e64">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106493e64 ">To edit a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106493e64 ">
              <p>Any one of these permission sets:</p><a name="c360_a_edit_segment__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_edit_segment__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, go to the **Segments** tab.
2. Select your segment.
3. To edit attribute rules or segment properties, click **Edit Rules** or **Edit Properties**.
    
    If you don’t see these options, the segment was created via an API and only supports a limited set of actions.

- **[Copy a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_copy_segment.htm&release=264.0.0&type=5)**  
    In Data 360, you can copy an existing segment to populate it with the same filters and customizations as an existing segment.
- **[Delete a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_segment.htm&release=264.0.0&type=5)**  
    Delete a segment if it’s no longer needed. If the segment is attached to an activation, delete the activation first.
- **[Deactivated Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_disable_segment.htm&release=264.0.0&type=5)**  
    If a segment is no longer needed, it can be deactivated through Data 360 and applies to all chosen targets. A deactivated segment no longer publishes, can’t be chosen for an activation, and can’t be re-enabled. If you plan to use the segment again, stop the publish schedule instead.