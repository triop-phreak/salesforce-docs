---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c223ed915ff8e345acf93b8931a5d457505fa941c2a04303646e0fe81f601bf
title: View Filter and Container Level Counts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_view_filter_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_view_filter_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f62dc7f94311e76a360be02c8e02e0a168690e5c4884199e8ff7f575844b6e7
description: Use the population counts displayed in the ribbon under each filter or container to evaluate their impact on your segment. Filter-level counts apply to direct attributes; container-level counts apply to related attributes (containers). Counts are available on both the Include and Exclude tabs.
products:
  - Data 360
release: "264"
---
# View Filter and Container Level Counts

Use the population counts displayed in the ribbon under each filter or container to evaluate their impact on your segment. Filter-level counts apply to direct attributes; container-level counts apply to related attributes (containers). Counts are available on both the Include and Exclude tabs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d123858e71">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123858e71 ">To create a container:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123858e71 ">
              <p>One of these permission sets:</p><a name="c360_a_view_filter_count__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_view_filter_count__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the Segments tab, select the segment, then click **Edit Rules**.
2. Click **Include** or **Exclude**. Each tab can have up to 50 filters.
3. Each filter (direct attribute) or container (related attributes) shows a population count in a ribbon below it. Initially, the ribbon displays Calculate population. Click the refresh icon to run and view the count.
    
    While the count runs, the ribbon shows **Calculating population….** . When it finishes, the ribbon shows **Population** (the number of records that match the criteria in that block). Click the refresh icon to update. If you use approximate count, the ribbon shows approximate population.
    
    If the count fails, the ribbon shows **Population count failed**. Use the error icon to view details and retry. A failed filter or container count doesn’t block saving, publishing, or segment counting.
    
    Counts return to **Calculate population** if you refresh the segment, edit that filter or container, or leave the segment builder.

You can see the impact of each filter and container on the segment and adjust rules as needed.