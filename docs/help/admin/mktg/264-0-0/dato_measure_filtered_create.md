---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d38e0304279675deba5f47641528fd8554efd74be6ea9429497b1e300780393b
title: Create a Filtered Measurement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_measure_filtered_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_measure_filtered_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1eaf7610556d07aac605db535be86c49869ec93733746c62b19dbd1d3a00d98
description: Create a filtered measurement to customize a measurement to include specific information correlating to certain dimensional attributes. For example, you want to display your impressions only from an ads verification source. You can create a filtered measurement based on impressions that is filtered for only the ads verification source. The filtered measurement is a separate measurement and does not affect the original measurement it is based on. Filtered measurements can only be based on system measurements, not calculated measurements.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Filtered Measurement

Create a filtered measurement to customize a measurement to include specific information correlating to certain dimensional attributes. For example, you want to display your impressions only from an ads verification source. You can create a filtered measurement based on impressions that is filtered for only the ads verification source. The filtered measurement is a separate measurement and does not affect the original measurement it is based on. Filtered measurements can only be based on system measurements, not calculated measurements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88065e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88065e38 ">To create filtered measurements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88065e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect and Mix** tab, select **Measurements**, and then **Filtered Measurements**.
2. Click **Add New**.
3. Define the general details:
    1. Name the filtered measurement.
    2. Select the measurement you want to filter.
    3. Add a symbol and color to appear next to the filtered measurement in reports.
4. To filter the filtered measurement by a specific date range, in the Filter section, select **Time Period**, and then select the date range.
5. To add a filter to your filtered measurement click **Add Filter** and define the filter. For example, a filter allows you to apply the filtered measurement to a specific data stream.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note To save your filtered measurement you must select a time period or add a filter.
6. Save your filtered measurement.