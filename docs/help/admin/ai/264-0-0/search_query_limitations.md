---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3ec7bbcbab33e370aabd3f6cbd61e9fef71a355bea39c90a6b155ad8ada2fab
title: Search Query Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_query_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_query_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 817cb1a9041d120da39d06ca0cada6074c5d28b3678434fbc7c464b902b6b0c2
description: Limits on search queries protect against service disruptions and help ensure optimal performance for normal usage.
products:
  - Cross Cloud
release: "264"
---
# Search Query Limits

Limits on search queries protect against service disruptions and help ensure optimal performance for normal usage.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25303e38">Feature or Function</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25303e41">Usage Limit</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25303e44">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d25303e38 ">Number of Search Queries</td>

          <td data-label="Usage Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25303e41 ">3,000 queries in a 5-minute interval per user</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25303e44 ">
            <p>Exceeding this limit throttles the user queries for the remainder of the 5-minute
              interval.</p>
            <p style="margin-bottom:0;">When the queries exceed the limit, consider distributing the query traffic over
              longer time periods.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature or Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d25303e38 ">Query Processing Time</td>

          <td data-label="Usage Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d25303e41 ">200,000 milliseconds cumulative CPU time in a 5-minute interval</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d25303e44 ">
            <p>Exceeding this limit throttles the user session for the remainder of the 5-minute
              interval.</p>
            <p style="margin-bottom:0;">When the queries exceed the limit, consider distributing the query traffic over
              longer time periods.</p>
          </td>

        </tr>
      </tbody>
    </table>