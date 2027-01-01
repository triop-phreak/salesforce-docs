---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb2f2d279b8848991dbc3bfbfde65342c42f9d7064b4f1fdf70a309fc2a4e658
title: Map a Pacing Dimension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_pacing_dimensions_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_pacing_dimensions_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 080957edafb3dac6227ba9ef265e61d4e0fbbf080a73f311564058f066e7bc8c
description: A pacing dimension divides data into shorter time periods to avoid data spikes. Map a pacing dimension according to the way your data is brought in. For example, if your data stream uses only the start date, map the Start Date to the Day dimension and then set the pacing period.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Map a Pacing Dimension

A pacing dimension divides data into shorter time periods to avoid data spikes. Map a pacing dimension according to the way your data is brought in. For example, if your data stream uses only the start date, map the Start Date to the Day dimension and then set the pacing period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21044e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21044e38 ">To map pacing dimensions: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21044e38 ">Admins</td>

          </tr>
        </tbody>
      </table>

1. When creating or editing a data stream, select **Map to Model**.
2. Map the pacing dimensions based on how your data is brought in.
    
    ![pacing\_mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_pacing_map.png)
    
    For example, if only the start date exists in the source file, map Start Date to the Day dimension. Then set the Pacing Period dimension to the time period defined in the source file. For example, if the source file displays measurements by week, select Week.
    
    ![pacing\_period](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_pacing_period.png)
    
    If both the start and end dates are provided, map Start Date to the Day dimension and End Date to the Pacing End Date dimension, respectively.