---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ccdd692f62e14a4c3917d162438fa2e8543210aaa51fc70384d829d2c76238b
title: Enable Permissions for CRM Streaming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_enable_permissions_for_crm_streaming.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_enable_permissions_for_crm_streaming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5615e429d81936b42dce65ce7cfa9b8f65de8119d367bdb84c2a9bd2a715a0b2
description: For CRM streaming, set these system and user permissions.
products:
  - Data 360
release: "264"
---
# Enable Permissions for CRM Streaming

For CRM streaming, set these system and user permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d104538e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104538e63 ">To ingest objects and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104538e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data 360 Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The Streaming processing mode can change to batch for certain scenarios. See [CRM Connector Streaming](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connector_streaming.htm&release=264.0.0&type=5 "Batch and stream processing handle data differently. Batch mode checks the data once at scheduled intervals of 10-15 minutes, and then processes and stores it in a Data Lake Object (DLO) that you can access. Streaming mode processes data with minimal latency, and reflects changes as soon as they're made in the org.").

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Select the **Data Cloud Salesforce Connector** permission set.
3. Click **System Permissions**.
4. Enable **View Setup and Configuration**, **Customize Application** and **Modify Metadata Through Metadata API Functions**.
5. Enable the **View All Users** permission located under **Users** for user data streams
6. Save your changes.