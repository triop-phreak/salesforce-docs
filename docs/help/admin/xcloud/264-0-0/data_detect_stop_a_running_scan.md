---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 432675aaad71342022cec4e9776e577c281392b8cdd42ecfe0623d5daa9915ce
title: Stop a Running Scan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_detect_stop_a_running_scan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_detect_stop_a_running_scan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4945a845dfd75877b2ed1c3011264e7584960e19dba17a44c5a204b8cba6174e
description: Stop a scan before it finishes to run a different scan or edit the policy settings and run the updated scan policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Stop a Running Scan

Stop a scan before it finishes to run a different scan or edit the policy settings and run the updated scan policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, Performance, and Unlimited Editions with the Salesforce Shield or Data Detect Licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42877e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42877e60 ">To stop a running scan</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42877e60 ">Manage user access to Data Detect feature</td>

          </tr>
        </tbody>
      </table>

1. Open the policy of the currently running scan.
2. From the Scan Status card, click **Stop Scan**.
3. Click **Stop Scan**.

The scan stops. This process takes a few minutes and running another scan queues it to run when the scan stops completely. Results of the objects scanned before the scan stopped are available from the Job Sessions page.