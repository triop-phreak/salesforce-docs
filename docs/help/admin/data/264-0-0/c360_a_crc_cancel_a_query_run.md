---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4411bb50dd09f2a46fb37bcec46ce8248d8233aa6fc7e442183877e96fbab68b
title: Cancel a Query Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_cancel_a_query_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_cancel_a_query_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94a76cca478471d69f5e87e8b7c33efa0acb16f9f3cace511fd4c2d64a923d8f
description: Cancel a query run that's in progress when you no longer need the result or you started the run by mistake.
products:
  - Data 360
release: "264"
---
# Cancel a Query Run

Cancel a query run that's in progress when you no longer need the result or you started the run by mistake.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise Editions</strong> (home org)</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d189695e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189695e57 ">To cancel a clean room query run:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189695e57 ">Data Cloud Architect OR Data Cloud Activation Manager OR Data Cloud Activation Specialist</td>

          </tr>
        </tbody>
      </table>

Cancel a run whether you started it manually or it started from a schedule.

1. In Data 360, go to the **Clean Rooms** tab.
2. Under **Collaborations**, open the collaboration that contains the running query.
3. Find the run that you want to stop, and click **Cancel Query Run**.
4. To confirm, click **Proceed**.
    
    Data 360 attempts to stop the run. Because processing happens quickly, a run that's near completion can still finish successfully.

Check the run's status on the Collaboration Results tab to confirm the outcome. See [View Clean Room Query Results](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_view_clean_room_query_results.htm&release=264.0.0&type=5 "Check the latest output for a clean room query whenever a manual or scheduled run completes.").