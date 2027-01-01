---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a666b81baf57ca1efd16a3c6e75648e3793791f8cb675310ded5144b4d6cb959
title: Re-run Data in API Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_rerun.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_rerun.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d86044ac8dddd1df9ac1b43255b2f6e70f486b2bc367e432cd9f33f4fd080410
description: Re-run doesn’t initiate the retrieval of new data into the data stream, it reruns the data stream’s existing data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Re-run Data in API Data Streams

Re-run doesn’t initiate the retrieval of new data into the data stream, it reruns the data stream’s existing data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65390e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65390e38 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65390e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams**, and then expand **Data Streams List**.
3. Select the data stream that you want to rerun, and from the top toolbar, click **Log**.
4. Select the specific data stream job(s) that you want to re-run, and click **Re-run**.
    
    ![api data stream rerun](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_api_rerun.png)
    
    The data stream job(s) are re-run, and the existing data contained in them is updated according to any new changes made to it.