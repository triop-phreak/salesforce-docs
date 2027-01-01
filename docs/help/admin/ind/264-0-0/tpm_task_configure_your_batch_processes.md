---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 087656b9a07a9e5aba2f396a5fe2506c32cd70b28bcecbb6ce54154ff55c80aa
title: Configure Your Batch Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_configure_your_batch_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_configure_your_batch_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 725f339651fea0864d850d5682e7ff78e8d995574e34f7891b97a0fea333386d
description: You can specify the custom settings that control the automatic scheduling of batch processes.
products:
  - Consumer Goods
release: "264"
---
# Configure Your Batch Processes

You can specify the custom settings that control the automatic scheduling of batch processes. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **Manage** next to Batch Process Configuration settings.
3. On the Custom Settings Batch Process Configuration page, click **New**.
4. Enter the required information, and then save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d58358e98">Field</th>
              <th class="slds-cell-wrap" scope="col" id="d58358e101">Description</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Name</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">Name of configuration setting record.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Batch Size</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">Size of the batch.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Apex Class</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">
                <p>Batch process class to be executed.</p>
                <ul>
                  <li>To schedule the calculation of the account plan, promotion, and tactic and to update
                    the account product list, select the Apex class as NightlyCalculation.</li>

                  <li>To schedule the Fund Auto-KPI calculation, select the Apex class as
                    FundCalculationSchedule.</li>

                  <li>To schedule the Rate-Based Funding Auto-KPI calculation, select the Apex class as
                    RBFAutoKPICalculationSchedule.</li>

                  <li>To schedule the Rate-Based Funding condition record generation, select the Apex class
                    as RBFConditionRecordSchedule.</li>

                  <li>To schedule the promotion push process, select the Apex class as
                    PromotionPushBatch.</li>

                </ul>

              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Days</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">Days of the week on which the server process must begin. Select one or more
                checkboxes.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Start Time</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">Time to start the server process.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Sales Org</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">Sales org for which the setting is defined.</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Last Run</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">Date and time at which the server was started for this sales org. </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Refresh Account Product List</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">
                <p>Specifies whether the account product list must be generated entirely.</p>
                <ul>
                  <li>If this option is selected, the system checks all the volume and condition records and
                    generates the list afresh.</li>

                  <li>If this option isn’t selected, the system considers only the volume or condition
                    records that have been modified since the last batch process run. In this scenario, the
                    system doesn't generate the Account Product List generated afresh, but modifies it.</li>

                </ul>

              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Promotion Template</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">18-character promotion template ID that's used for batch process triggers.
              </td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Field" headers="d58358e98">Job Name</td>
              <td class="slds-cell-wrap" data-label="Description" headers="d58358e101">Name of the job. Text field with a maximum of 255 characters.</td>
            </tr>
          </tbody></table>