---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 919b3aa0d027f73c5bf395ea983b713a80b4a9a0244927048860d650c16b73a2
title: Pause a Data Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/csi_pause_data_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.csi_pause_data_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbc875469dac3453985772a28c8e48cc4bb3552c44bad1a37ba94b295c99542b
description: To stop generating insights temporarily and reduce flex credit consumption, pause the data transform. Data processing stops across the entire pipeline and any in-progress processing is terminated within 20 minutes. Interactions that were being processed when the transform was paused can't be processed again.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Pause a Data Transform

To stop generating insights temporarily and reduce flex credit consumption, pause the data transform. Data processing stops across the entire pipeline and any in-progress processing is terminated within 20 minutes. Interactions that were being processed when the transform was paused can't be processed again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Channels available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with the Customer Signals Intelligence add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1882e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1882e71 ">To pause transform:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1882e71 ">Data Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, use Quick Find to go to **Customer Signals Intelligence**.
2. From Configure Channels and Insights, go to the channel you want to pause insights for and click **Edit**.
3. Turn on **Pause Data Transform**.

To start generating insights again, turn off **Pause Data Transform**. Select the date from when you want insights to be generated.