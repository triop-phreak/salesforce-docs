---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e45ed863429bbf904c7ab9d8411c6b454f9534eb8fa0b8e6669eadce2da82a5
title: Create a Batch Job to Process the Delete Closed Cases Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_case_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_case_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac3ce588dce22c1e95de73bf08609583fcc3e731bf0385ed965d48e625bac348
description: Create a batch job to process all the closed case records for the Delete Closed Cases flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Batch Job to Process the Delete Closed Cases Flow

Create a batch job to process all the closed case records for the Delete Closed Cases flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1402e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1402e58 ">To create a batch job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1402e58 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search and select **Batch Management**.
3. Click **New**.
4. Provide the following details:
    
     
    | Field | Description |
    | --- | --- |
    | Name and API Name | Process Closed Cases |
    | Group | Support |
    | Execution Process | Delete\_Closed\_Cases |
    | Batch Size | 1500 |
    | Retry Count | 2 |
    | Retry Interval | 1,000 |
5. Click **Next**.
6. Provide the following details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1402e228">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1402e231">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1402e228 ">Flow Input Variable</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1402e231 ">RecordID</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1402e228 ">Object</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1402e231 ">Case</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1402e228 ">Conditions</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1402e231 ">
                  <ul>
                    <li>Select Records When: All conditions are met (AND)</li>

                    <li>Field: IsClosed</li>

                    <li>Operator: Equals</li>

                    <li>Type: Value</li>

                    <li>Value: True</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Save**.
8. Activate the batch job.

For the last step, create a flow that runs the batch job based on the schedule you define.

#### See Also

- [Create a Batch Job](https://help.salesforce.com/s/articleView?id=ind.task_create_batch_job.htm&release=264.0.0&type=5 "Use a batch job to automate the processing of large volumes of records for a business process configured in Salesforce Flow.")