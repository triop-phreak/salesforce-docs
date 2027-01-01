---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22ee4ca387779bc6c007c02e6149e04468234fca3ee78b806e184f5c8b274dfc
title: Identity Resolution Ruleset Processing Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_resolution_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_resolution_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d2100954b50fb20cb2b085702c6e0fdc74ff63c69f5f8ef93e8d81c7960b76e
description: Summary statistics are available after a ruleset job runs for the first time. The Resolution Summary shows the results of the most recent run. The Processing History tab lists each job run for the ruleset, grouped by day and then by hour.
products:
  - Data 360
release: "264"
---
# Identity Resolution Ruleset Processing Results

Summary statistics are available after a ruleset job runs for the first time. The Resolution Summary shows the results of the most recent run. The Processing History tab lists each job run for the ruleset, grouped by day and then by hour.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.548209366391184%">
          <col style="width:72.45179063360881%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83456e38">Term</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83456e41">Definition</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e38 ">Ruleset Name</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e41 ">The name given to the ruleset.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e38 ">Ruleset Status</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e41 ">
              <p>Indicates the ruleset’s status.</p>
              <ul>
                <li>New—The ruleset was created, but no match or reconciliation rules have been
                  added. The ruleset job hasn’t run yet.</li>

                <li>Publishing—Ruleset publication is in progress. Data from the last publish is
                  available until publishing is complete. Reload the page to see the updated
                  status.</li>

                <li>Published—The ruleset was published. Changes to the ruleset are used the next
                  time that the ruleset job runs.</li>

                <li>Deleting—Ruleset deletion is in progress.</li>

                <li>Delete Failed—The ruleset deletion failed. Contact Salesforce Customer Support
                  for help.</li>

                <li>Error—The ruleset has a problem. Contact Salesforce Customer Support for
                  help.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e38 ">Last Job Status</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e41 ">
              <p>Indicates the status of the most recent ruleset job.</p>
              <ul>
                <li>Blank (no status)—The ruleset was created, but no match or reconciliation
                  rules have been added.</li>

                <li>Scheduled—The ruleset job is ready and waiting to start running.</li>

                <li>In Progress—The ruleset job is running. Unified profiles from the last
                  successful publish are available until the job is completed.</li>

                <li>Succeeded—The ruleset job ran successfully.</li>

                <li>Succeeded with Warnings—The job finished, but errors caused Data 360 to skip
                  or filter out some records during matching. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_resolution_troubleshooting_ir_errors.htm&amp;release=264.0.0&amp;type=5" title="Understand what ruleset processing errors mean and how to resolve them.">Troubleshoot Identity Resolution Ruleset Processing Errors</a> for help with
                  understanding and resolving errors.</li>

                <li>Skipped—The ruleset job was skipped because there were no changes to data
                  streams, to records in the source data model object, or to the ruleset's
                  configuration.</li>

                <li>Error—There was a problem running the ruleset job. Contact Salesforce Customer
                  Support for help.</li>

                <li>Failed—The ruleset job failed. Contact Salesforce Customer Support for
                  help.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e38 ">Source Profiles</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e41 ">The count of profiles in the source data model objects.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e38 ">Total Unified Profiles</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e41 ">The number of unified customer profile records that the ruleset job
              created.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e38 ">Consolidation Rate</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e41 ">
              <p>The amount by which source profiles were combined to produce unified profiles,
                calculated as 1 - (number of unified individuals / number of source
                individuals).</p>
              <p style="margin-bottom:0;">For example, if you ingest 100 source records and create 80
                unified profiles, your consolidation rate is 20%.</p>
              <p style="margin-bottom:0;">To increase the consolidation
                rate, try adding more match rules. To reduce the consolidation rate, try removing
                some match rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e38 ">Known Unified Profiles</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e41 ">The number of unified profiles made up of at least one known source profile.
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e38 ">Anonymous Unified Profiles</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d83456e41 ">The number of unified profiles made up of only anonymous source
              profiles.</td>

          </tr>
        </tbody>
      </table>

## Processing History

The Processing History tab lists each job run for the identity resolution ruleset, with its run triggers, processing duration, and error or warning statuses.

Job runs are grouped by day and then by hour. Expand a day to see its hours, and expand an hour to see each job run's start time, processing duration, and one or more run reasons. Hour rows use your org's time zone, and job run start times use your local time zone. To see details about a job run, such as what triggered it and its job type, hover over its start time. Some run reasons also show more details when you hover over them.

Day and hour rows can show one of four statuses.

- Succeeded: The job run finished without problems.
- Warning: The job run finished, but it has problems to review.
- Error: The job run failed and needs action.
- Multiple Issues: Some job runs on that day have warnings, and others have errors.

To see the details for a warning or error, hover over the status.

When you contact Salesforce Customer Support about a job run, include its job ID from the Job ID column.