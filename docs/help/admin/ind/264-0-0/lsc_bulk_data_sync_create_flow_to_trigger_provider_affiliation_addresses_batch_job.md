---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35d8a8b1b5184f50c80e929be76c28e739de997e7cacee12b20af02fcb772b73
title: Sequence Address Batch Jobs by Using a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_bulk_data_sync_create_flow_to_trigger_provider_affiliation_addresses_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_bulk_data_sync_create_flow_to_trigger_provider_affiliation_addresses_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f1f7a6337b6113140461d72af3c87f184b4a3975243a80148584fcb3210db6e
description: To make sure that address synchronization batch jobs run in the correct order, create a flow that automatically initiates the Process Provider Affiliation Addresses batch job only after the Process HCP Contact Point Addresses batch job completes.
products:
  - Life Sciences
release: "264"
---
# Sequence Address Batch Jobs by Using a Flow

To make sure that address synchronization batch jobs run in the correct order, create a flow that automatically initiates the Process Provider Affiliation Addresses batch job only after the Process HCP Contact Point Addresses batch job completes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43578e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43578e68 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43578e68 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Flows in the Quick Find box, select **Flows**, and then select **New Flow**.
2. In the New Flow window, select **Platform Event - Triggered Flow**.
3. For Platform event, select **Batch Job Status Changed Event** and in Advanced settings, select **Run this flow as the user that triggered the event**.
4. Create a decision element that uses a record or answers from a screen input to determine a flow path.
    1. On the flow canvas, add a Decision element.
    2. Enter a label and API name for the element, for example Is HCP Contact Point Addresses Batch Job Complete?
    3. Give labels for the outcomes and enter these conditions.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <thead class="slds-text-title_caps ">
                    <tr><th class="slds-cell-wrap" scope="col" id="d43578e159">Resource</th>
                    <th class="slds-cell-wrap" scope="col" id="d43578e162">Operator</th>
                    <th class="slds-cell-wrap" scope="col" id="d43578e165">Value</th>
                  </tr></thead>
                  <tbody><tr class="">
                    <td class="slds-cell-wrap" data-label="Resource" headers="d43578e159">Triggering BatchJobStatusChangedEvent -&gt; Batch Job</td>
                    <td class="slds-cell-wrap" data-label="Operator" headers="d43578e162">Equals</td>
                    <td class="slds-cell-wrap" data-label="Value" headers="d43578e165">Process_HCP_Contact_Point_Addresses’s BatchJobDefinitionId<p>Example batch job
                        definition ID: 0maxx0000000001AAA</p>
                    </td>
                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" data-label="Resource" headers="d43578e159">Triggering BatchJobStatusChangedEvent -&gt; Batch Job</td>
                    <td class="slds-cell-wrap" data-label="Operator" headers="d43578e162">Does not Equal</td>
                    <td class="slds-cell-wrap" data-label="Value" headers="d43578e165">Cancelled</td>
                  </tr>
                </tbody></table>
    4. Click **Done**.
5. Create variables that store the batch job runtime parameters and make the value available for output.
    1. From the toolbox, select **Manager** and then select **New Resource**.
    2. For Resource Type, select **Variable**.
    3. For API Name, enter batchJobRuntimeParameters.
    4. For Data Type, select **Text**.
    5. Select **Available for output**.
    6. Click **Done**.
6. Create a Get Records element to retrieve the HCP Contact Point Addresses batch job details.
    1. On the flow canvas, add a Get Records element.
    2. Enter a label and API name for the element, for example Get Batch Job Record.
    3. For Object, select **Batch Job**.
    4. Under Filter Account Records Condition Requirements, select **All Conditions are Met (AND)**.
    5. For Field, enter Id, then select **Run ID**.
    6. For Operator, select **Equals**.
    7. For Value, select **Resource Triggering BatchJobStatusChangedEvent -> Batch Job**.
    8. For How Many Records to Store, select **Only the first record**.
    9. For How to Store Record Data, select **Choose fields and assign variables (advanced)**.
    10. For Where to Store Field Values, select **In separate variables**.
    11. For Field, select **Runtime Parameter**.
    12. For Value, select **batchJobRuntimeParameters**.
    13. Click **Done**.
7. Create these formulas to get the individual batch job runtime parameters.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d43578e417">API Name</th>
                <th class="slds-cell-wrap" scope="col" id="d43578e420">Data Type</th>
                <th class="slds-cell-wrap" scope="col" id="d43578e423">Formula</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="API Name" headers="d43578e417">extractedStartTime</td>
                <td class="slds-cell-wrap" data-label="Data Type" headers="d43578e420">TEXT</td>
                <td class="slds-cell-wrap" data-label="Formula" headers="d43578e423">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>
LEFT(
  MID(
    {!batchJobRuntimeParameters},
    FIND('{"name":"startTime","value":"', {!batchJobRuntimeParameters}) + LEN('{"name":"startTime","value":"'),
    50
  ),
  FIND(
    '"',
    MID(
      {!batchJobRuntimeParameters},
      FIND('{"name":"startTime","value":"', {!batchJobRuntimeParameters}) + LEN('{"name":"startTime","value":"'),
      50
    )
  ) - 1
)
</code></pre>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="API Name" headers="d43578e417">extractedEndTime</td>
                <td class="slds-cell-wrap" data-label="Data Type" headers="d43578e420">TEXT</td>
                <td class="slds-cell-wrap" data-label="Formula" headers="d43578e423">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>
LEFT(
  MID(
    {!batchJobRuntimeParameters},
    FIND('{"name":"endTime","value":"', {!batchJobRuntimeParameters}) + LEN('{"name":"endTime","value":"'),
    50
  ),
  FIND(
    '"',
    MID(
      {!batchJobRuntimeParameters},
      FIND('{"name":"endTime","value":"', {!batchJobRuntimeParameters}) + LEN('{"name":"endTime","value":"'),
      50
    )
  ) - 1
)
</code></pre>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="API Name" headers="d43578e417">startTimeAsDateTime</td>
                <td class="slds-cell-wrap" data-label="Data Type" headers="d43578e420">Date/Time</td>
                <td class="slds-cell-wrap" data-label="Formula" headers="d43578e423">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DATETIMEVALUE(SUBSTITUTE(SUBSTITUTE({!extractedStartTime}, "T", " "), "Z", ""))</code></pre>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="API Name" headers="d43578e417">endTimeAsDateTime</td>
                <td class="slds-cell-wrap" data-label="Data Type" headers="d43578e420">Date/Time</td>
                <td class="slds-cell-wrap" data-label="Formula" headers="d43578e423">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DATETIMEVALUE(SUBSTITUTE(SUBSTITUTE({!extractedEndTime}, "T", " "), "Z", ""))</code></pre>
                </td>
              </tr>
            </tbody></table>
8. Create an Action element to trigger the Process Provider Affiliation Addresses Batch job. This element uses the startTimeAsDateTime and endTimeAsDateTime formulas.
    1. Select the Category as **Batch Job**, and then select the **Process Provider Affiliation Addresses** batch job.
    2. For Label, enter Trigger Process Provider Affiliation Address Batch Job.
        
        The API name is automatically populated.
    3. In the Set input values section, select startTime as **startTimeAsDateTime** and endTime as **endTimeAsDateTime**.
    4. Click **Done**.
9. Save and activate the flow.