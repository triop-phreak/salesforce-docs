---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f6aefddfe74d1e4b02a3cb07a961778a09a15e4efe8c12c2034e4a9ad92e46f
title: Generate a Filter Population Breakdown for Your Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_generate_filter_population_breakdown.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_generate_filter_population_breakdown.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 743048682c521bb3f99e595931d37744c5e364927e425985f8700b9c36920469
description: See the individual and cumulative impact of each Include and Exclude filter before you activate the segment.
products:
  - Data 360
release: "264"
---
# Generate a Filter Population Breakdown for Your Segment

See the individual and cumulative impact of each Include and Exclude filter before you activate the segment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d70702e71">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70702e71 ">To generate a population breakdown:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70702e71 ">
              <p>One of these permission sets:</p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

A filter population breakdown report analyzes how attributes and filters change the segment across Include and Exclude logic.

1. Go to the **Segments** tab, select the segment, and click **Edit Rules**.
2. Click **Generate Population Breakdown**.
3. To check the report status, click **View Population Breakdown**.
    
    The population breakdown report shows the filter-level and cumulative impact of the Include and Exclude filters.

- **[View Filter Population Breakdown](https://help.salesforce.com/s/articleView?id=data.c360_a_filter_population_breakdown_report.htm&release=264.0.0&type=5)**  
    After you start a report, open it to see how each Include and Exclude filter changes the audience, from the first filter through the final count.