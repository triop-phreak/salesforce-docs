---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2ab89dffb0ac1f7a0f918bb2e703c8a2d53bcaab3a51b450f1dc1925920b674
title: Trace Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_tracemode.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_tracemode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2c5afa99bb4d242a9fb6c6677572e641c28b0f92bac31c4021b7315d1b6a4ea
description: Admins can use the Trace Mode feature to trigger a backend request to trace information related to a specific remote device. This feature helps to analyze and support an issue with the device.
products:
  - Consumer Goods
release: "264"
---
# Trace Mode

Admins can use the Trace Mode feature to trigger a backend request to trace information related to a specific remote device. This feature helps to analyze and support an issue with the device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The Trace mode feature simplifies the process of troubleshooting the issues in the database content on the remote devices. The Trace mode can be enabled or disabled remotely. Only authenticated users can request and view the information of remote devices.

A request is triggered every time the System Management Console (SMC) needs mobile device data. The Synchronization engine decides whether Trace Mode has to be activated.

The request is then routed to the dedicated mobile device by using Synchronization Web Service. At the beginning of replication, the device calls the DeviceInfo API to fetch the request initiated by SMC. At the end of Replication, a response is sent for the request by using Synchronization Web Service. The Synchronization Web Service supports a URL to receive the compressed JSON with the result.

The URL consists of a request ID. After the request is submitted, it’s pushed into the request table.

All the parameters and requests are validated by the Web Service method. If no data request is found open, an HTTP 403 Forbidden message is returned.

If a data request is found in the JSON result, the request is parsed and stored for asynchronized processing. A thread runs the asynchronized process at user-configured intervals and sends the result back to the Web Service method along with the ID and the GZipped JSON.

The HTTP-Get API that is used to fetch the requests from the server is also used to put—HTTP-Put—the results into the server.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19828e86">Request Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19828e89">API Standard Format</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Request Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19828e86 ">Get Request
            (HTTP-Get)</td>

          <td data-label="API Standard Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d19828e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>https://[ServerName]:[Port]/SuncService/DeviceInfo/DeviceID=[DeviceID]</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Request Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d19828e86 ">Put the result
            (HTTP-Put)</td>

          <td data-label="API Standard Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d19828e89 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>https://[ServerName]:[Port]/SuncService/DeviceInfo/[RequestID]</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

The result JSON consists of two JSON sections. The first JSON section consists of column names and the type of the table. The second JSON section consists of row data pertaining to the table.