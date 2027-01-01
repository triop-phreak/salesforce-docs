---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 283ecf1b3e4ec6e2d2b99dc976f4d7be53eb680615bcd6dc417c4c741e11aaec
title: Show Coverages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_show_coverages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_show_coverages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c92b1a19049e692c37949e187cb5b848b6437c2e2fab45b572d4722a915785e8
description: Select, modify, or view coverage for any specific work source.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Show Coverages

Select, modify, or view coverage for any specific work source.

## Input Fields

These are the parameters for Work Source Coverage Configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work Source ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies the record ID to select or view ‌coverage.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Read Only</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether to pass a boolean value to determine if the coverages are editable or read only.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Selected Coverages</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether to include discounts for the work source as a text which comes from related JSON value.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Identifies the ID to track the event when it is produced or consumed through the Lightning Message Service (LMS).</td></tr></tbody></table>

## Output Fields

None

## Published LMS Events and Triggers

These are the events and their trigger condition while modifying coverage for a specific work source.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">coverageselectionchange</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers when you select and save coverages.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers if an error occurs when fetching this data:</p><a name="aslm_show_coverages__ul_epc_bbn_q2c"><!-- --></a>
              <ul id="aslm_show_coverages__ul_epc_bbn_q2c">
                <li>Child asset data</li>

                <li>Asset Warranties</li>

                <li>Service Contracts or Contract Line Items</li>

                <li>Entitlements</li>

                <li>QLI Data for the Work Source</li>

                <li>Work Source data</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">urlnavigation (Operation type : action: 'RecordPage', Operation Status : openNewTab:
              true)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers ‌when you enter the record ID and click the coverage hyperlinks in
              this window.</td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

None