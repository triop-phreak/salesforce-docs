---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ed67f14729893b21cabf74fc513d0595e1ee941098949d1cad006f3ae031f34
title: Device Events Log Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_deviceeventslogs_filters_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_deviceeventslogs_filters_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 786bffad898f3848d9497c00e84e26fb470bcc21519341687d382925e44120bd
description: The table shows the fields and options in the Filter section.
products:
  - Consumer Goods
release: "264"
---
# Device Events Log Filters

The table shows the fields and options in the Filter section.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1215e68">Field or Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1215e71">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Search</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you perform a free text search on the device event log table.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Submitted By</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by Salesforce user names.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Start</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by log entry-generated timestamp.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">End</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by log entry-generated timestamp.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Event Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by type of error or exception that occurred in the client
              system.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Device Platform</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by the OS of the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Device Model</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by the model of the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Device OS version</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by the OS version of the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Installation ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by the ID of the mobile device.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Sync Version</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">Lets you search by the Consumer Goods Cloud Sync app version.</td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Min Log Level</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">
              <p>Lets you search by the log level. These are the log levels:</p>
              <ul>
                <li>Security</li>
                <li>Error</li>
                <li>Warn</li>
                <li>Info</li>
                <li>Debug</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field or Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e68 ">Namespace</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1215e71 ">
              <p>Lets you limit search results by the namespace prefixes:</p>
              <ul>
                <li>SYNC</li>
                <li>FW</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>