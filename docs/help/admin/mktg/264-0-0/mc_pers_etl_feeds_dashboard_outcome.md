---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c36e1b44d057ead626af40962507ed94b471ac2e7fca16b95560d344b789fdd
title: Processing Outcome Status for ETL Jobs That Have Reached Terminal Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_feeds_dashboard_outcome.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_outcome.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d46a5be2bd580ddfff1b2edd61a317abd1e8c5acd5bb57acf9cafb16b326de0
description: When an ETL job finishes (successfully or not), it reaches a Terminal status. After an ETL job has reached a Terminal status, Personalization won’t change its status again.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Processing Outcome Status for ETL Jobs That Have Reached Terminal Status

When an ETL job finishes (successfully or not), it reaches a **Terminal** status. After an ETL job has reached a **Terminal** status, Personalization won’t change its status again.

The following table describes status indicators for ETL jobs that have reached **Terminal** status.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:85.71428571428571%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89163e50">Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89163e53">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d89163e50 ">
              <strong class="uicontrol">Complete</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89163e53 ">Personalization has successfully completed loading and processing data
              from the feed file. Personalization moves the feed file to the "processed"
              folder.</td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d89163e50 ">
              <strong class="uicontrol">Error</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89163e53 ">
              <p>An error occurred during processing. A job fails entirely if the error
                threshold reaches 10%. An error can result from one of the following
                factors: </p>
              <ul>
                <li>Malformed feed file. The data doesn’t conform to our ETL file
                  requirements as described in <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_file_requirements.htm&amp;release=264.0.0&amp;type=5" title="ETL files contain entries such as users, products, subscription list members, promotions, transactions, and more. These files must be in a CSV format and can be encrypted or compressed. The file formats must follow the explicit schema requirements for each ETL data feed. Typically, you upload ETL files automatically using the SFTP site, but you can also manually upload a file.">ETL File Requirements</a>. For a specific ETL feed type, see <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_data_feed.htm&amp;release=264.0.0&amp;type=5" title="Use these ETL data feeds for ETL integration.">Available ETL Data Feeds</a> to
                  check that the header labels are spelled correctly and that the data
                  is in the proper format.</li>
                <li>System error. An issue occurred in the Personalization system. Try
                  uploading the file again.</li>
              </ul>
              <p>When a running ETL job results in an error, Personalization moves the
                feed file to the “failed” folder. If another job is
                <strong class="uicontrol">Queued</strong>, Personalization automatically starts that
                <strong class="uicontrol">Queued</strong> job.
              </p>
              <p style="margin-bottom:0;">When a queued job results in an
                error, the file remains. A new job tries to queue it for
                processing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d89163e50 ">
              <strong class="uicontrol">Canceled </strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89163e53 ">
              <p>The ETL job was canceled during processing. An ETL job can be canceled
                in one of the following ways: </p>
              <ul>
                <li>User canceled. A user requested that Personalization cancel the ETL
                  job.</li>
                <li>System canceled. Canceling can occur when a
                  <strong class="uicontrol">Queued</strong> ETL job is canceled during a software
                  release (<strong class="uicontrol">Release</strong> status).
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d89163e50 ">
              <strong class="uicontrol">Resumed </strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d89163e53 ">Personalization has created a separate ETL job to resume processing the
              feed file associated with this ETL job. The new ETL job contains all future
              updates for this ETL file. This ETL job remains in the Feeds Dashboard Past
              Runs for historical and logging purposes.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Navigate the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_use.htm&release=264.0.0&type=5 "Open the Feeds Dashboard and explore ETL jobs that are queued, in progress, or complete.")