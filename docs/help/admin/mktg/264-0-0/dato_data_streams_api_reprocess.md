---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d58ea347114c0e513614366c70a66c6515370e984a160c8a1c19c8fc92ae93b0
title: Re-process Data in API Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_reprocess.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_reprocess.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 309eab1bcaccd137dcb991b5bfd83135d98462401be195e86cea93f5aa3992f8
description: Re-process is a common action that updates the data within a selected data stream. The most popular use for Re-process is when a dataset changes on the platform’s side, such as Facebook, and the user wants to pull the update back to Marketing Cloud Intelligence. This action proactively pulls the new data instead of waiting for a scheduled update to take place (if applicable).
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Re-process Data in API Data Streams

Re-process is a common action that updates the data within a selected data stream. The most popular use for Re-process is when a dataset changes on the platform’s side, such as Facebook, and the user wants to pull the update back to Marketing Cloud Intelligence. This action proactively pulls the new data instead of waiting for a scheduled update to take place (if applicable).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13340e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13340e38 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13340e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams**, and then expand **Data Streams List**.
3. Select the data stream from the list, and from the top toolbar, click **Process** to open the **Process Data** dialog.
    
    ![api datastream update by reprocessing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_api_reprocess.png)
4. Select the relevant date ranges for the data that you’re reprocessing.
5. To process data for days that the data steam failed, select **Process Data Stream Failed Days**.
6. Click **Process**. New data is retrieved for the specified date range, including failed retrievals.