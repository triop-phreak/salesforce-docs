---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad821fcd1458d4c0693ca22503af2c00e676a433e840ced4de0181900d51c05
title: Sync History Details Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_synchistory_details_filters_section.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_synchistory_details_filters_section.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78f27090017656909177671fc796bef5bc2aa611f8623ace80220b56db628022
description: Lists the filters available on the Sync History Details page for narrowing sync step logs by device.
products:
  - Consumer Goods
release: "264"
---
# Sync History Details Filters

Lists the filters available on the Sync History Details page for narrowing sync step logs by device.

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

The table shows the filters in the Sync History Details page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d924e71">Filter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d924e74">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e71 ">Sync Step</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e74 ">
              <p>Lets you limit the search
                results
                to a specific sync step. These are the supported values:</p>
              <ul>
                <li>Upload</li>
                <li>Execute_FSOD</li>
                <li>Download</li>
                <li>Download_NFT</li>
                <li>Download_App_Content</li>
                <li>Download_Attachment</li>
                <li>Purging_Data</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e71 ">Sync Success</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e74 ">
              <p>Lets you filter searches by the result of a sync step. You can filter by these values:</p>
              <ul>
                <li>True: Shows the successful sync steps.</li>
                <li>False: Shows the failed sync steps.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e71 ">Start Time / End Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e74 ">Lets you filter searches by the sync start or end timestamp.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e71 ">Duration (in secs)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e74 ">Lets you filter searches by the total time taken for sync. You can specify a minimum
              and a maximum value (in seconds).</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e71 ">API Calls</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e74 ">Lets you filter searches by the number of API calls used during sync. You can refine
              the search result by a minimum and a maximum value.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e71 ">Processed records</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d924e74 ">Lets you filter searches by the number of records that are processed during sync. You
              can refine the search result by a minimum and a maximum value.</td>

          </tr>
        </tbody>
      </table>