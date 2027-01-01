---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6db0e646785e876a3b56de3bf35122f9fd9efec1b33d3aee3ed35467708af86
title: Check Batch Data Transform Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e795145c8d56fae85729eb017707c12ac8972a8dd533453b04ba2218f1bee5b
description: After you’ve created at least one batch data transform, clicking the Data Transforms tab leads you to the Recently Viewed screen, where you can view a data transform's status.
products:
  - Data 360
release: "264"
---
# Check Batch Data Transform Status

After you’ve created at least one batch data transform, clicking the Data Transforms tab leads you to the Recently Viewed screen, where you can view a data transform's status.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73344e36">Data Transform Status</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73344e39">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Transform Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e36 ">
            <p style="margin-bottom:0;">Active</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e39 ">The data transform is active and available to run. </td>

        </tr>
        <tr class="">
          <td data-label="Data Transform Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e36 ">
            <p style="margin-bottom:0;">Processing</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e39 ">The data transform is in progress.</td>

        </tr>
        <tr class="">
          <td data-label="Data Transform Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e36 ">
            <p style="margin-bottom:0;">Deleting</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e39 ">The data transform is in the process of being removed.</td>

        </tr>
        <tr class="">
          <td data-label="Data Transform Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e36 ">
            <p style="margin-bottom:0;">Error</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e39 ">The data transform encountered an error and isn’t active.</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73344e109">Last Run</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73344e112">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Last Run" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e109 ">
            <p style="margin-bottom:0;">None</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e112 ">The batch data transform hasn't run.</td>

        </tr>
        <tr class="">
          <td data-label="Last Run" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e109 ">
            <p style="margin-bottom:0;">Pending</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e112 ">The batch data transform is preparing to run, either based on the schedule set by the
            user or by the user having clicked Run Now. </td>

        </tr>
        <tr class="">
          <td data-label="Last Run" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e109 ">
            <p style="margin-bottom:0;">In Progress</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e112 ">The batch data transform is running. </td>

        </tr>
        <tr class="">
          <td data-label="Last Run" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e109 ">
            <p style="margin-bottom:0;">Success</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e112 ">The batch data transform ran successfully on all nodes. </td>

        </tr>
        <tr class="">
          <td data-label="Last Run" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e109 ">
            <p style="margin-bottom:0;">Failure</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e112 ">The batch data transform couldn’t run.</td>

        </tr>
        <tr class="">
          <td data-label="Last Run" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e109 ">
            <p style="margin-bottom:0;">Canceled</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73344e112 ">The user canceled the batch data transform.</td>

        </tr>
      </tbody>
    </table>

If the job fails or completes with a warning, click the job name to get more details.

View an individual batch data transform’s status by clicking on its name. The Details screen shows the last run status, the data transform status, its definition, created date, and time of its last run.

The Refresh History tab on the Details screen shows the status for each time the batch data transform has run. You can view error messages about a data transform, the date it was last run, and the status of its last run.