---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9174764de38d515c91a1ab2adeac564e237bcedda589e728e9814dbf7446579e
title: Monitor Device Health Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_devicehealth_devicehealth_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_devicehealth_devicehealth_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 502052b20f3f5dfaaebcfee7c9f07c8fb7acdda0b465d1c77bc39aa3ba092bdb
description: By default a few components are added to the Monitor Device Health Dashboard components.
products:
  - Consumer Goods
release: "264"
---
# Monitor Device Health Dashboard

By default a few components are added to the Monitor Device Health Dashboard components.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Components of Monitor Device Health Dashboard">
        <caption>Components of Monitor Device Health Dashboard</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2316e73">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2316e76">Embedded report</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2316e79">Details shown</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e73 ">Synchronization Device Health</td>

            <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e76 ">
              <p>Device Health</p>
              <p style="margin-bottom:0;">You can filter the devices’ list by using either the Sync
                Status or Framework (FW) status.</p>
            </td>

            <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e79 ">
              <p>A chart with the number of mobile devices that are running the Consumer Goods
                Cloud offline mobile app and using Consumer Goods Cloud Sync. The sections of the
                chart are:</p>
              <ul>
                <li>Center: Shows the total number.</li>
                <li>Green area: Shows the number of mobile devices that have no warnings or
                  errors.</li>
                <li>Amber area: Shows the number of mobile devices that have warnings.</li>
                <li>Red area: Shows the number of mobile devices that have encountered
                  errors.</li>
              </ul>
              <p style="margin-bottom:0;">You can see the details of devices with a specific status by clicking the
                corresponding section of the chart.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e73 ">Application Device Health</td>

            <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e76 ">
              <p>Device Health</p>
              <p style="margin-bottom:0;">You can filter the devices’ list by using either the Sync
                Status or FW status.</p>
            </td>

            <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e79 ">
              <p>A chart with the FW status of mobile devices that are running the Consumer
                Goods Cloud mobile app . The sections of the chart are:</p>
              <ul>
                <li>Center: Shows the total number of mobile devices.</li>
                <li>Green area: Shows the number of mobile devices that have no warnings or
                  errors.</li>
                <li>Amber area: Shows the number of mobile devices that have warnings.</li>
                <li>Red area: Shows the number of mobile devices that have encountered
                  errors.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e73 ">Free Disk Space</td>

            <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e76 ">Free Disk Space</td>

            <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e79 ">
              <p>A chart that shows the free disk space available in the mobile device. The
                categories of the free disk space are:</p>
              <ul>
                <li>High (&gt; 1 GB)</li>
                <li>100 MB ( &lt; 1 GB)</li>
                <li>Low (&lt; 100 MB)</li>
                <li>Unknown</li>
              </ul>
              <p>The sections of the chart are:</p>
              <ul>
                <li>Green area: Shows the number of mobile devices that have more than 1 GB of
                  disk space available.</li>
                <li>Pink area: Shows the number of mobile devices that have less than 100 MB of
                  disk space available.</li>
                <li>Blue area: Shows the number of mobile devices that have an unknown amount of
                  disk space available (when using web browser).</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e73 ">Device Event Log Errors Per Day</td>

            <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e76 ">Device Event Log Errors Per Day</td>

            <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e79 ">
              <p>The sections of the chart are:</p>
              <ul>
                <li>Y-axis: Shows the total number of device event logs that have severity
                  errors.</li>
                <li>X-axis: Shows the Device Event Log Error generation date.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e73 ">Last Download Sync Alert</td>

            <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e76 ">Last Download Sync Alert</td>

            <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e79 ">
              <p>Shows the number of mobile devices without any successful downloads in the last
                7 days. The data shown in the chart are:</p>
              <ul>
                <li>Last Successful Download: Shows the timestamp when the last sync Status was
                  received.</li>
                <li>Last Successful Upload: Shows the timestamp when the last sync Status was
                  uploaded successfully.</li>
                <li>Last Successful FSOD: Shows the timestamp of the last successfully executed
                  First Sync of Day on a mobile device. The timestamp is independent of other
                  types of synchronizations. If the application is uninstalled and then
                  reinstalled, the entry is cleared.</li>
                <li>App Installation ID: Shows the ID of an installation of a Consumer Goods Cloud
                  mobile app on a mobile device.</li>
                <li>Link to Device Logs: Shows the links to these device log pages:<ul>
                    <li>Device Event Logs</li>
                    <li>Sync History</li>
                    <li>Device KPI Tracing</li>
                  </ul>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e73 ">Devices Synced Today</td>

            <td data-label="Embedded report" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e76 ">Today Synced Device</td>

            <td data-label="Details shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d2316e79 ">Shows the number of mobile devices synced on the current day.</td>

          </tr>
        </tbody>
      </table>