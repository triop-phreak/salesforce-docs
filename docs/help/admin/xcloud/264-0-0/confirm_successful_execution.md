---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb811c5cebc5c0500f247305f768d49743ee20a11d8c93a64365e04b2b505141
title: Confirm Successful Execution Using Run Logs Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/confirm_successful_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.confirm_successful_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f9afa2699e363567e4fae5de54dbab0024d478a0a96be52535217b307e4a902
description: Use the Run Logs tab to check that an execution was successful, identify missed steps, and resolve errors.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Confirm Successful Execution Using Run Logs Tab

Use the Run Logs tab to check that an execution was successful, identify missed steps, and resolve errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26572e52">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26572e52 ">To view Run Logs:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26572e52 ">ModifyAllData and PrivacyCenter</td>

        </tr>
      </tbody>
    </table>

The Run Logs tab provides key information for every policy run, including the Run Log Name, Status, Message, Created Date, Execution ID, and Configuration ID. Run logs track important steps in the masking process.

- _Run Log Name_: a 6-digit number unique to each run log within your org that represents a single step in the process
- _Status_: states that the run was successful (Success) or encountered an error (Error)
- _Message_: describes the outcome of the run and details the nature of any errors
- _Created Date_: the date when the run log was created and usually the date when the policy was run
- _Execution ID_: a 13-digit number unique to each masking process
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note Because a run log is generated for each step in the process, multiple run logs can have the same execution ID.

By default, the Recently Viewed list is pinned. To view all run logs, click the dropdown arrow next to Recently Viewed and select **All** as your list view.To pin or unpin a list view, select the pin icon.

![All list view option in Recently Viewed dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/run_logs_all.png)

![pin icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/run_logs_pin.png)