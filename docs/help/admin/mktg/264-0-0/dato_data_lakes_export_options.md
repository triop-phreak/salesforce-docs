---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70df1fbcf78ae07bb5d47bc4b44f83bef51dcc16e0a365dde624595bdc6cecb5
title: Granular Data Center Query Export Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_export_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_export_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06760af9a7267aab6e9450064764bf0f5cf903d6e1f8b4b172f8df8a6fcfbf99
description: After you create and run your queries, you can download the results locally, export, and schedule an export for your results.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Granular Data Center Query Export Options

After you create and run your queries, you can download the results locally, export, and schedule an export for your results.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69626e36">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69626e39">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d69626e36 ">Download</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69626e39 ">Download your query locally on your computer. File format: CSV</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d69626e36 ">Export to</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69626e39 ">
            <p>Export your query results directly to your preferred location.</p>
            <p>Delivery
              Methods:</p>
            <ul>
              <li>S3</li>
              <li>SFTP</li>
              <li>Azure Blob</li>
              <li>Google Cloud Storage</li>
              <li>Email (By default, the file format for email is CSV Friendly Formatting and
                can’t be modified)</li>
            </ul>
            <p>File Format:</p>
            <ul>
              <li>ORC</li>
              <li>PARQUET</li>
              <li>CSV</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d69626e36 ">Schedule Export</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69626e39 ">
            <p>Schedule an export to automatically export your query results based on the
              frequency you select.</p>
            <p>Delivery Methods:</p>
            <ul>
              <li>S3</li>
              <li>SFTP</li>
              <li>Azure Blob</li>
              <li>Google Cloud Storage</li>
              <li>Email (By default, the file format for email is CSV Friendly Formatting and
                can’t be modified)</li>
            </ul>
            <p>File Format:</p>
            <ul>
              <li>ORC</li>
              <li>PARQUET</li>
              <li>CSV</li>
            </ul>
            <p>Frequency Options:</p>
            <ul>
              <li>Hourly</li>
              <li>Daily</li>
              <li>Weekly</li>
              <li>Bi-Weekly</li>
              <li>Monthly</li>
              <li>Quarterly</li>
              <li>Yearly</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>