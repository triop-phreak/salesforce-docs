---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc1f6c265368d574544369873f7d2f6c876ee00798d510dd6d2769c3889f1ca7
title: Create a Nested Segment in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_nested_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_nested_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 166b010a81f14a50da2eae184f663b4fab3298bdd6e96839597a222962f92e0e
description: Reuse filters and maintain consistency in your data by using an existing segment built on profile objects to build a new nested segment. A nested segment is a combination of an outer segment and inner segment. Each nested segment can have up to 50 filters in each tab.
products:
  - Data 360
release: "264"
---
# Create a Nested Segment in Data 360

Reuse filters and maintain consistency in your data by using an existing segment built on profile objects to build a new nested segment. A nested segment is a combination of an outer segment and inner segment. Each nested segment can have up to 50 filters in each tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d201119e63">Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201119e63 ">To create a nested segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201119e63 ">
              <p>One of these permission sets:</p><a name="c360_a_nested_segments__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_nested_segments__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In the segment canvas, click the **Segments** tab.
    
    The list shows the segments that you can nest. You can’t nest dynamic segments and segments in error or inactive state, so they aren’t listed.
2. Click the segment that you want to reuse. You can view the description next to the segment name.
    
    You can’t use an outer nested segment as an inner segment, and the inner and outer segments must be in the same Segment On entity. If you edit the rules of an inner nested segment, the changes are applied to all the outer segments attached to it.
3. Click **Edit Rules**.
4. Drag your segment to the canvas.
    
    You can open the segment in a different tab to review its content by clicking the arrow icon next to the segment’s name.
5. On the Include or Exclude tab, select the publish behavior.
    
    1. **Use Last Published Membership**: Use the segment population from the most recent publish of the child segment.
        
        This option is recommended when:
        
        - The segment contains complex, computationally intensive logic.
        - You prefer improved performance over real-time freshness.
        - The child segment’s data is relatively stable and refreshed at predictable intervals.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
        
        Note Ensure the child segment is published at least once. Its population doesn't refresh with the parent segment's publish schedule.
    2. **Use Segment Criteria**: Copy the filter criteria of the child segment into the parent segment.
        
        This option is recommended when:
        
        - Real-time updates are critical, and changes in the child segment must immediately reflect in the parent segment.
        - The child segment’s filters are simple, as the parent segment’s total filter limit (50 filters per tab) includes both child and parent filters.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note For rapid segments and segments that use grouping, ranking, and limiting rules, only the Last Published Membership option is available. The Segment Criteria option isn’t supported for these segment types.
6. Click **Done**, and then click **Save**.