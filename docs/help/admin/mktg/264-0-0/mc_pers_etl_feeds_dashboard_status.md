---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdeb0be532ae5e8eafc0340edbb647035474f5e0e23571c5da3d366924347496
title: Feed Processing Status for Running ETL Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_feeds_dashboard_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 449f77096952dd12fef253e8424ae741137ce9c6146aa114243f90cc55693f36
description: The Feeds Dashboard displays the status of running ETL jobs.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Feed Processing Status for Running ETL Jobs

The Feeds Dashboard displays the status of running ETL jobs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:85.71428571428571%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32762e38">Status</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32762e41">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d32762e38 ">
              <strong class="uicontrol">Initialized</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32762e41 ">
              <p>The ETL feed job has been requested. After a job is initialized, it
                proceeds to either: </p>
              <ul>
                <li><strong class="uicontrol">Preparing</strong> if it’s starting to run, or</li>
                <li><strong class="uicontrol">Queued</strong> if another job is running.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d32762e38 ">
              <strong class="uicontrol">Queued</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32762e41 ">The ETL job is queued and ready to process at the next available
              opportunity. Personalization queues an ETL job if another ETL job, currently
              in progress, is updating the same type of objects that the
              <strong class="uicontrol">Queued</strong> ETL job will update.
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d32762e38 ">
              <strong class="uicontrol">Preparing</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32762e41 ">Personalization makes sure the ETL job can run properly before starting
              to process the data. This status appears after
              <strong class="uicontrol">Initialized</strong> or <strong class="uicontrol">Queued</strong> and
              before <strong class="uicontrol">Running</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d32762e38 ">
              <strong class="uicontrol">Running</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32762e41 ">The ETL job is processing and loading data into the Personalization
              system. The feed file temporarily resides in the “processing”
              folder.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Navigate the Feeds Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_feeds_dashboard_use.htm&release=264.0.0&type=5 "Open the Feeds Dashboard and explore ETL jobs that are queued, in progress, or complete.")