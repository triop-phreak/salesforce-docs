---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5deff5a720d9ca755d94ee5623ae052270d1f371ebf494811bc09370cc6113b6
title: Configure Data Stream Refresh and Frequency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_adv_streams_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72b0e9c5fbc79cd9afd331f33625b8ef4a726364b2190e9fe1324f0bae9a9a47
description: If you’re creating or editing an API connector data stream, you can define the frequency and schedule for refreshing the data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Configure Data Stream Refresh and Frequency

If you’re creating or editing an API connector data stream, you can define the frequency and schedule for refreshing the data stream.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10788e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10788e38 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10788e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams**, and then expand **Data Streams List**.
3. Select the data stream that you want to modify and click the edit icon.
4. Click edit in the **Automate Data Refresh**window.
    
    ![Configure when to refresh data streams](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_refresh_configure.png)
    
    1. To determine when the data stream refreshes, select the frequency from the **Schedule Frequency** dropdown.
    2. To determine the time the data stream refreshes, select the **Hour** from the dropdown.
    3. To define the number of days that you want to allow for span days, select the **Statistic Span Days** from the dropdown. For example, you select 10 days and your sliding window is defined for 30 days. When you run the report, you see three different files, each showing 10 days.
    4. To define the number of days back that you want to retrieve data whenever the data stream is processed, starting from yesterday, select the **Sliding Window** from the dropdown.
5. To disable data refresh for a stream, select the stream, and disable the stream in the status.