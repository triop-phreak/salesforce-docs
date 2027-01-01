---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa5b602ce78cd9a98ec562adaa1be5c0569ad9a828461acd63f6a661990c9581
title: Troubleshoot Setup and Configuration Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_run_error_analysis_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_run_error_analysis_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69d428f9ae2b4ea67c4353c037aa284d6836241b4e5090b1d1c42b4e7753eb57
description: A Data Processing Engine definition run can fail when the user who ran the definition or the writeback user of the definition don't have the required permissions. Learn how to resolve user access issues for definition runs.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot Setup and Configuration Issues

A Data Processing Engine definition run can fail when the user who ran the definition or the writeback user of the definition don't have the required permissions. Learn how to resolve user access issues for definition runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Fixes for Setup and Configuration Issues

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13798e69">Issue</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13798e72">Error Code</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13798e75">Resolution</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e69 ">A definition run fails because the user running the definition doesn't have a required
            license.</td>

          <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e72 ">USER_ERROR_REQUIRED_LICENSE_MISSING</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e75 ">Assign the required license to the user, then run the definition again. Contact your
            Salesforce account executive to purchase needed licenses or add-ons.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e69 ">A definition run fails because the user doesn't have access to the required CRM
            Analytics dataset folder.</td>

          <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e72 ">USER_ERROR_DATASET_FOLDER_ACCESS_MISSING</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e75 ">Grant the user access to the required dataset folder, then run the definition
            again.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e69 ">A definition run fails because the user doesn't have sufficient access to one or more
            required resources.</td>

          <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e72 ">USER_ERROR_ACCESS_MISSING</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e75 ">Confirm that the required Setup objects are enabled, the specified objects are
            available in your org, and the user has Read and Create permissions for the objects. For
            example, if the definition uses the Order object, confirm from Setup in Order Settings that
            the object is enabled.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e69 ">A definition run fails because a required permission or license isn't enabled in the
            org.</td>

          <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e72 ">USER_ERROR_REQUIRED_PERMISSION_OR_LICENSE_DISABLED</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e75 ">Enable the required permission or assign the required license, then run the definition
            again.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e69 ">A definition run fails because the user can't view or write to datasets created by
            using the Analytics Cloud Integration user license.</td>

          <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e72 ">USER_ERROR_REQUIRED_PERMISSION_MISSING</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e75 ">
            <p>Assign the required permission to the user, then run the definition again. </p>
            <p>To grant
              access via the Analytics Cloud Integration User license, you must have the Manage Profiles
              and Permission Sets permission. </p>
            <ul>
              <li>From Setup, in the Quick Find box, enter <strong class="uicontrol">Permission Sets</strong>, and
                then select it.</li>

              <li>Click <strong class="uicontrol">New</strong> and enter a permission set name. The API name is
                automatically populated based on the permission set name.</li>

              <li>In the License dropdown, select <strong class="uicontrol">Analytics Cloud Integration</strong> User,
                and save the permission set.</li>

              <li>On the Permission Sets overview page, open the permission set that you created, click
                <strong class="uicontrol">System Permissions </strong>&gt; <strong class="uicontrol">View All Data</strong>, and save
                the permission set changes.
              </li>

              <li>On the Permission Sets overview page, click <strong class="uicontrol">Manage Assignments</strong> &gt;
                <strong class="uicontrol">Add Assignments</strong>, select the user with the Analytics Cloud
                Integration User profile, click <strong class="uicontrol">Assign</strong>, and then click
                <strong class="uicontrol">Done</strong>.
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e69 ">A definition run fails because the org has exceeded the CRM Analytics API hourly user
            limit.</td>

          <td data-label="Error Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e72 ">USER_ERROR_CRMA_LIMIT_EXCEEDED</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d13798e75 ">Wait for the limit window to reset, then run the definition again. If the issue
            persists, contact Salesforce Support to review your limits.</td>

        </tr>
      </tbody>
    </table>