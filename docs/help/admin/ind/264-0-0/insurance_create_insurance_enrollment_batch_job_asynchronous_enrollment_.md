---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8699750cf8bdaa5bd5ff2f67028032b728da862e48b3be3a211530b7378743e5
title: Create the Insurance Enrollment Batch Job for Asynchronous Bulk Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_insurance_enrollment_batch_job_asynchronous_enrollment_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_insurance_enrollment_batch_job_asynchronous_enrollment_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9efebafdf624bea9e80afda6a7eb761c93bcba54da5999ad0328497b289ac666
description: Create a batch job to process bulk enrollment requests asynchronously.
products:
  - Insurance
release: "264"
---
# Create the Insurance Enrollment Batch Job for Asynchronous Bulk Enrollment

Create a batch job to process bulk enrollment requests asynchronously.

To create batch jobs, users must have the `BatchManagementAddOn` license.

1. From Setup, in the Quick Find box, enter Batch Management, and then select **Batch Management**.
2. Click **New**.
3. In the New batch job, enter these values:
    
     
    | Field | Value |
    | --- | --- |
    | **Name** | Insurance Enrollment |
    | **API Name** | Insurance \_Enrollment |
    | **Description** | For LG ENrollment Process |
    | **Process Type** | Flow |
    | **Execution Process** | Enrollment Flow |
    | **Group** | Group 1 |
    | **Batch Size** | 50 |
    | **Retry Count** | 1 |
    | **Retry Interval** | 1000 |
4. Click **Next**, and then enter these values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d149541e249">Field</th>
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d149541e252">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d149541e249 ">
                  <strong class="uicontrol">Flow Input Variable</strong>
                </td>

                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d149541e252 ">
                  <kbd>groupCensusMemberId</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d149541e249 ">
                  <strong class="uicontrol">Object</strong>
                </td>

                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d149541e252 ">
                  <kbd>Group Census Member</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d149541e249 ">
                  <strong class="uicontrol">Conditions</strong>
                </td>

                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d149541e252 ">
                  <strong class="uicontrol">All Conditions Are Met (AND)</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d149541e249 "><strong class="uicontrol">Resource</strong>: <kbd>Group Census ID</kbd></td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149541e249 "><strong class="uicontrol">Operator</strong>: <kbd>Equals</kbd></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149541e252 "><strong class="uicontrol">Type</strong>: <kbd>Input Variable</kbd></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149541e252 "><strong class="uicontrol">Value</strong>: <kbd>groupCensusId</kbd></td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d149541e249 "><strong class="uicontrol">Resource</strong>: <kbd>Relationship to Primary Member</kbd></td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d149541e249 "><strong class="uicontrol">Operator</strong>: <kbd>Equals</kbd></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149541e252 "><strong class="uicontrol">Type</strong>: <kbd>Value</kbd></td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149541e252 "><strong class="uicontrol">Value</strong>: <kbd>Self</kbd></td>

              </tr>
            </tbody>
          </table>
5. Click **Save**, and then **Activate**.