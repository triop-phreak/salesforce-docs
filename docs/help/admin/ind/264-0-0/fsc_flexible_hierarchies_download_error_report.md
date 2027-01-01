---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8670c992777bac30c9da4ee5128bc036d1103193741758bd1d186e3ca709cd5
title: Review Hierarchy Validation Errors and Download the Error Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_download_error_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_download_error_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d383794adcf1378510ef7f4b279ec365d32dcb963eca54b00375ac2bddf807dd
description: Review validation errors for your flexible hierarchies to ensure your data is accurate and complete. Inspect the Flexible Hierarchy Validation Job Run and Job Run Item records to view specific failures and affected hierarchies. Download a detailed error report to get a comprehensive view of validation errors.
products:
  - Financial Services
release: "264"
---
# Review Hierarchy Validation Errors and Download the Error Report

Review validation errors for your flexible hierarchies to ensure your data is accurate and complete. Inspect the Flexible Hierarchy Validation Job Run and Job Run Item records to view specific failures and affected hierarchies. Download a detailed error report to get a comprehensive view of validation errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d367474e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d367474e68 ">To view Flexible Hierarchy Validation Job Run and Job Run Item records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d367474e68 ">Flexible Hierarchy Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d367474e68 ">To download the error report:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d367474e68 ">Flexible Hierarchy Admin</td>

          </tr>
        </tbody>
      </table>

A flexible hierarchy validation job run record stores an execution instance of a hierarchy validation job that includes validation requests for one or more hierarchies. A flexible hierarchy validation job run item record stores the execution status and results for a specific hierarchy processed in a validation job.

1. From the App Launcher, search and select **Flexible Hierarchy Validation Job Runs**.
2. Click a record to view its details.
3. To view the execution status and results for a specific hierarchy processed in this validation job run, click a record from the Flexible Hierarchy Validation Job Run Items list.
4. After the validation job run is completed, to download the validation error report in the CSV format, click **Download Validation Error Report**.