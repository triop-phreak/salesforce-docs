---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e947253f30020e40ffe7a8f6e26926ff0d8a5e983b1bdb14b0de8656eaee2b37
title: Sync History Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_synchistory_filters_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_synchistory_filters_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a49157d68473d2fa2ccc7a92ed78f40d1b46474e8146c86e08cf919d9a7a26f
description: Use filters to view specific sync history.
products:
  - Consumer Goods
release: "264"
---
# Sync History Filters

Use filters to view specific sync history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Here’s the list of filters that you can use to filter sync history.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4293e71">Filter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4293e74">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">Lets you search by mobile device user.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Sync Run Completed Only</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">Lets you search the completed syncs.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Installation ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">Lets you search by mobile device ID.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Connection Type At Start</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">
              <p>Lets you search by type of network connection used in the mobile device when the sync
                is initiated. Possible values are:</p>
              <ul>
                <li>none</li>
                <li>cellular</li>
                <li>wifi</li>
                <li>2G</li>
                <li>3G</li>
                <li>4G</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Sync Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">
              <p>Lets you search by type of sync.</p>
              <ul>
                <li>Background Sync</li>

                <li>FSOD</li>

                <li>Initial Sync</li>

                <li>On Demand</li>

                <li>Regular Sync</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Sync Triggered By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">
              <p>Lets you search by how the sync was triggered. </p>
              <ul>
                <li>Scheduler refers to background sync</li>

                <li>User Action refers to syncs that a user manually triggers. Use this option
                  when a sync is triggered when a user initiates a business process that requires
                  on demand data download.</li>

                <li>SyncOnOnline refers to syncs that the system triggers when there is a change
                  in the connection status for the device.</li>

                <li>SyncOnResume refers to syncs that the system triggers when the app changes
                  from background to foreground.</li>

                <li>SyncOnStartup refers to syncs that the system triggers on app restart.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Start Time / End Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">Lets you search by sync start or end time.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Sync State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">
              <p>Lets you search by state of sync.</p>
              <p>If a sync is complete, the state of the
                sync can be one of these:</p>
              <ul>
                <li>Synchronized</li>

                <li>Download Issue</li>

                <li>Upload Issue</li>

                <li>Up and Download Issues</li>

              </ul>
              <p style="margin-bottom:0;">If a sync isn’t complete, the state of the sync can either be Connection
                Issue, Cancelled, or Error.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Duration (in secs)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">
              <p>Lets you search by total time taken for a sync. The value is entered in seconds
                (secs).</p>
              <p style="margin-bottom:0;">You can limit the results between a lower and upper value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Sync completion time (in secs)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">Lets you search by the time taken in seconds to complete a sync process. The
              value captured in this field excludes the queue waiting time. If the Queue sync
              users at maximum limit setting is disabled, this field shows the Duration value by
              default.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Total API Calls</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">Lets you search by total number of API calls executed during a sync.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Uploaded Records / Downloaded Records</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">Let you search by the total number of records that were downloaded or
              uploaded.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e71 ">Sync ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d4293e74 ">Lets you search by the sync ID. The sync ID is unique in the org. Use the ID to match
              the log information from device logs with the logs captured in the org.</td>

          </tr>
        </tbody>
      </table>