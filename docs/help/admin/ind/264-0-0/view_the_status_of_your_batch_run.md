---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2182bbaeb89410021d94463929c15769852fbc8e7a4d703239c9b0ec1dce5bb8
title: View the Status of Your Batch Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/view_the_status_of_your_batch_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.view_the_status_of_your_batch_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e718d2602e96f6da80a84b305f65e445f624544504dfa066ccaeeb47ebfe06cd
description: Monitor server batch processes on the Batch Run Status page, which shows the state, progress, and runtime of each process. The page is available only if you enabled monitoring in Processing Services.
products:
  - Consumer Goods
release: "264"
---
# View the Status of Your Batch Run

Monitor server batch processes on the Batch Run Status page, which shows the state, progress, and runtime of each process. The page is available only if you enabled monitoring in Processing Services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

From the App Launcher, go to **All Items** **Batch Run Status**.

The Batch Run Status Detail page shows this information.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d77856e73">Field</th>
            <th class="slds-cell-wrap" scope="col" id="d77856e75">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73"><strong class="uicontrol">Batch Information</strong></td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">&nbsp;</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Batch Name</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Name of the batch process.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Batch Chain</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Process chain ID. The ID is the same for all the processes that are included
              in a process chain and is used to determine the processes that belong to the same
              process worker.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Job Name</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Job name under which the process is scheduled.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Process Count</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Total number of process instances that are involved in job
              processing.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73"> Batch State</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">State of the batch. The system shows one of these options:<ul>
                <li>Running</li>
                <li>Error</li>
                <li>Done</li>
                <li>Fatal</li>
              </ul>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If the process experiences any error, the system selects the value
                    of&nbsp;Batch State&nbsp;as&nbsp;Error. The process continues to run despite the error, but the
                    status remains the same.</div>
                </div>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Batch Type</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Type of the batch. The system shows one of these options: <ul>
                <li>Worker: Used by Processing Services worker processes.</li>
                <li>APEX: Used by Salesforce APEX&nbsp;batch processes.</li>
                <li>Managed: Used by Processing Services-managed batch processes.</li>
                <li>Web: Used by loaders.</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Sales Org</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Sales org for which the batch process is run.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Transaction ID</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Log transaction ID&nbsp;that's assigned to the batch process. Use the ID&nbsp;to fetch
              log messages of the process.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73"><strong class="uicontrol">Runtime Information</strong></td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">&nbsp;</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Start Date</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Start date and time of the server process.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">End Date</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">End date and time of the server process.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Duration Time</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Duration of the batch in milliseconds. This is shown only for the processes
              for which the Batch State is&nbsp;Done.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Last Update Date</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Date and time at which the server process was last updated for this sales
              org.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Progress Current Value</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">
              <p>Progress of the batch process.</p>
              <p>For example, for a batch process, a progress value of 24 of 30 indicates that the
                system has processed 24 promotions out of the 30 total promotions.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Items Scheduled</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Number of job items that were scheduled for the job.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Items Done</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Number of job items that were processed successfully.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Field" headers="d77856e73">Items Error</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d77856e75">Number of job items that resulted in an error.</td>
          </tr>
        </tbody></table>

The Batch Run Status Details related list shows the records of the progress of the batch process. The system creates records at the interval that's configured in Processing Services. For example, if you configure the progress interval to 3,00,000 milliseconds, the system creates a record of the progress of the batch process in the Batch Run Status Details related list every five minutes.

The related list shows this information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d77856e200">Field</th>
          <th class="slds-cell-wrap" scope="col" id="d77856e202">Description</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Field" headers="d77856e200">Entry Date</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d77856e202">Date of the entry of the record.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field" headers="d77856e200">Detail Type</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d77856e202">The possible values are: <ul>
              <li>Progress</li>
              <li>KPI</li>
              <li>Error</li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field" headers="d77856e200">KPI Value</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d77856e202">JSON construct that contains information about the KPIs that are relevant for the
            batch process execution. The system shows this value only if the&nbsp;Detail
            Type&nbsp;is&nbsp;KPI.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field" headers="d77856e200">Progress Value</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d77856e202">Progress of the batch process. The system shows this value only if the&nbsp;Detail
            Type&nbsp;is&nbsp;Progress.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Field" headers="d77856e200">Error Value</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d77856e202">Any error that the batch process experiences. The system shows this value only if
            the&nbsp;Detail Type&nbsp;is&nbsp;Error.</td>
        </tr>
      </tbody></table>