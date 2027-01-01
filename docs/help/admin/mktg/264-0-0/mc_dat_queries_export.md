---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d2276eaae29b28950933c42e1ee5b3c27d8907aba1a37fedc4b6a05b28a58af
title: Query Export Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_queries_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_queries_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0820026ca3f1f7139ea99682cf1668d42b87b2bd15ddf3823dbde65d7073beb6
description: After you create and run your queries, you can download the results locally, export, and schedule an export for your results.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Query Export Options

After you create and run your queries, you can download the results locally, export, and schedule an export for your results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Limitations apply to selected export methods, based on the query tool you’re using - SQL or Builder. See [Query Limitations](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_queries_limits.htm&release=264.0.0&type=5 "There are two tools you can use to create queries, the query builder and SQL. SQL should be used for more complex use cases. If you experience any limitations with the preview or downloading your data, consider the export or schedule export options.") for more information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20339e67">Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20339e70">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d20339e67 ">Download</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20339e70 ">Download your query locally on your computer. File format: CSV</td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d20339e67 ">Export to</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20339e70 ">
              <p>Export your query results directly to your preferred location.</p>
              <p>Delivery Methods:</p>
              <ul>
                <li>S3</li>
                <li>SFTP</li>
                <li>Azure Blob</li>
                <li>Google Cloud Storage</li>
                <li>Email (By default, the file format for email is CSV Friendly Formatting and can’t be
                  modified)</li>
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
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d20339e67 ">Schedule Export</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d20339e70 ">
              <p>Schedule an export to automatically export your query results based on the frequency
                you select.</p>
              <p>Delivery Methods:</p>
              <ul>
                <li>S3</li>
                <li>SFTP</li>
                <li>Azure Blob</li>
                <li>Google Cloud Storage</li>
                <li>Email (By default, the file format for email is CSV Friendly Formatting and can’t be
                  modified)</li>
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