---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d86ddedf8d1cf01550b66f1e9995625717ffa5a728cd2a91c291f5cb741a8d65
title: Create a Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_create_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_create_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89dc5a13360318dc601718123ea61b08d92a990837e6cb9ca365c46c00923f3a
description: Use a batch job to automate the processing of large volumes of records for a business process configured in Salesforce Flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Batch Job

Use a batch job to automate the processing of large volumes of records for a business process configured in Salesforce Flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2105e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e58 ">To create a batch job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e58 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Batch Management, and select it.
2. Click **New**.
3. Define the batch job.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2105e121">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2105e124">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e121 ">Name</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e124 ">Enter the name of the batch job. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e121 ">Process Type</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e124 ">
                  <p>Select the process type that represents the Salesforce product where the
                    business process that the batch job must execute is configured.</p>
                  <p>If the
                    business process is configured in Salesforce Flow, select
                    <strong class="uicontrol">Flow</strong>.
                  </p>
                  <p style="margin-bottom:0;">The process types that are available to
                    you depend on the licenses available in your org.</p>
                </td>


              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e121 ">Execution Process</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e124 ">Select an active flow or business process to execute.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e121 ">Batch Size</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e124 ">Enter the size of each batch job part.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e121 ">Retry Count</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e124 ">Enter the number of times to rerun a failed batch job.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e121 ">Retry Interval</td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e124 ">Enter the number of milliseconds to wait before running the failed batch
                  job again.</td>

              </tr>
            </tbody>
          </table>
    
    ![New batch job.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/batch_job.png)
4. Click **Next**.
5. Configure the batch job.
    
    The configuration options available to you differ based on the Salesforce product where the business process is configured and the process type of the batch job. Here are two types of configuration options:
    
    - Business processes configured in Salesforce Flow:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2105e243">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2105e246">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e243 ">Flow Input Variable</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e246 ">The text input variable that uniquely identifies the records that the
                      batch job sends to the flow to process.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e243 ">Object</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e246 ">
                      <p>Select the object whose records the batch job must filter and send to
                        the flow.</p>
                      <p style="margin-bottom:0;">You can select records from big objects by using the <a href="https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/tooling_api_objects_batchprocessjobdefinition.htm" target="_blank">BatchProcessJobDefinition Tooling
                          API</a>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d2105e243 ">Conditions</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e246 ">
                      <p>Select the filter conditions based on which records must be selected
                        for the batch job.</p>
                      <p>You can filter records with a value you define or by
                        using input variables. Input variable values are defined in the flow that
                        runs the batch job.</p>
                      <p>To filter records based on future and previous
                        days, use an input variable to send date literal inputs from a flow or an
                        Apex resource. These date literals are supported:</p>
                      <ul>
                        <li>The NEXT_N_DAYS:n</li>

                        <li>N_DAYS_AGO:n</li>

                      </ul>
                      <p style="margin-bottom:0;">For more information, see <a href="https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_dateformats.htm" target="_blank">Date Formats and Date Literals in WHERE
                          in SOQL and SOSL Reference</a>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e246 ">
                      <p>Select <strong class="uicontrol">Use records from a file</strong> to process
                        specific record IDs included in a CSV file. When this option is selected,
                        you can't add filter conditions. </p>
                      <p style="margin-bottom:0;">Use this option to process a specific
                        set of records identified in a CSV file, or when users need to upload
                        files through screen flows for dynamic batch processing.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
        
        ![Conditions of a batch job.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/batch_job_conditions.png)
    - Business process configured in other Salesforce products:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2105e340">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2105e343">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e340 ">Object</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e343 ">
                      <p>Select the object whose records the batch job must filter and send to
                        the business process.</p>
                      <p>You can select records from big objects by using the
                        <a href="https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/tooling_api_objects_batchprocessjobdefinition.htm" target="_blank">BatchProcessJobDefinition Tooling
                          API</a>.
                      </p>
                      <p style="margin-bottom:0;">Some process types and business processes
                        automatically filter the list of objects available to you.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e340 ">Related Objects</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e343 ">
                      <p>Select up to three related objects of the selected object whose fields
                        you want to use to:</p>
                      <ul>
                        <li>Create record filter conditions</li>

                        <li>Group records for processing together</li>

                      </ul>
                      <p>If the selected object is Contact, you can select Account as a
                        related object, filter contacts by account status and group contacts by
                        account for processing.</p>
                      <p style="margin-bottom:0;">The ability to select related objects is
                        only available with a limited set of process types.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e340 ">Conditions</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e343 ">
                      <p>Select the filter conditions based on which records must be selected
                        for the batch job. The filter conditions can use fields from the selected
                        object, and if available, fields from the selected related objects.</p>
                      <p>You
                        can filter records with a value you define or by using input variables.
                        Input variable values are defined in the flow that runs the batch
                        job.</p>
                      <p>To filter records based on future and previous days, use an
                        input variable to send date literal inputs from a flow or an Apex
                        resource. These date literals are supported:</p>
                      <ul>
                        <li>The NEXT_N_DAYS:n</li>

                        <li>N_DAYS_AGO:n</li>

                      </ul>
                      <p style="margin-bottom:0;">For more information, see <a href="https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_dateformats.htm" target="_blank">Date Formats and Date Literals in WHERE
                          in SOQL and SOSL Reference</a>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e340 ">Group By</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2105e343 ">
                      <p>Select a field that's used to uniquely identify and group records for
                        processing. The group by field can be a field from the selected object or,
                        if available, a field from one of the selected related objects.</p>
                      <p>If the
                        selected object is Quote and a selected related object is Opportunity, you
                        can group quotes by the opportunity's associated account.</p>
                      <p style="margin-bottom:0;">The
                        ability to select a group by field is only available with a limited set of
                        process types.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
        
        ![Configuration of a batch job.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/batch_job_configuration.png)
        
        If you see additional configuration options, they are specific to your selected process type. To learn more about these settings, see the help for the Salesforce product that supports that process type.
6. Save and activate the batch job.
    
    You can't edit an active batch job and only active batch job can run. If you deactivate a batch job, its already scheduled runs fail .

To create batch jobs programmatically, use [Metadata API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/batch_metadata.htm).

#### See Also

- [Batch Management Workflows](https://help.salesforce.com/s/articleView?id=ind.concept_workflow.htm&release=264.0.0&type=5 "Batch Management has two distinct workflows: configuring a batch job for a business process and the automated workflow of batch job runs. Review the steps involved in each workflow for an overview of how to work with Batch Management.")
- [Create a Batch Job to Process the Delete Closed Cases Flow](https://help.salesforce.com/s/articleView?id=ind.task_case_batch.htm&release=264.0.0&type=5 "Create a batch job to process all the closed case records for the Delete Closed Cases flow.")