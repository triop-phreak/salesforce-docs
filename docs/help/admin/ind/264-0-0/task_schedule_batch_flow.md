---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72a23d512557fb5e145b1b35f0778e00057737940cb6f5bd68782f121bc64ad0
title: Run a Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_schedule_batch_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_schedule_batch_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc71276a6a59d10b24bba1f5fd6e6ded18641048c4d5e327406a1d85e83545a0
description: A flow is used to run batch jobs. After a batch job is activated, it appears as an action in the Flow Builder. Use the Batch Job action to schedule your batch job's runs.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Run a Batch Job

A flow is used to run batch jobs. After a batch job is activated, it appears as an action in the Flow Builder. Use the Batch Job action to schedule your batch job's runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3266e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3266e60 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3266e60 ">Manage Flows system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3266e60 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3266e60 ">Run Flows system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3266e60 ">To run a batch job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3266e60 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

Based on the business requirements of your batch job, add the Batch Job action to:

- A scheduled flow to run the batch job on a specific schedule.
- A triggered flow to run the batch job on triggers such as record creation or event completion.
- An autolaunched flow to run that batch job on external system triggers such as APIs.

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search and select **Flows**.
3. Click **New Flow**.
4. Configure the flow.
5. Add the **Action** element at the specific point in the flow where the batch job must run as part of the flow's business logic.
    
    If the flow runs only the batch job, add the Action element only to the flow.
6. Complete these steps to configure the Action element for the batch job:
    
    1. Either search for the Batch Job action of the batch job by using its API name or find the action from the Batch Job category.
    2. If your batch job or your business flow has input variables, specify their values.
    3. If your batch job is configured to use a CSV file containing the IDs of the records to process as input, turn on the Content Document ID input variable, and specify the file ID as the value.
        
        If each batch job run processes a different CSV file, use a flow resource to specify the file ID at the start of each run.
    
    ![Batch job action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/batch_job_action.png)
7. Configure the remaining elements in the flow.
8. Save and activate the flow.

- **[Can I Schedule Multiple Batch Jobs Using a Single Scheduled Flow?](https://help.salesforce.com/s/articleView?id=ind.concept_multiple_batch_flow.htm&release=264.0.0&type=5)**  
    Yes, you can create a single flow and associate multiple batch jobs with it. Each batch job can run independently or based on the results of a previous batch job in the same flow. A flow can't run multiple batch jobs simultaneously. Use the Wait element in the flow to run one batch job at a time.
- **[Resume a Flow After a Batch Management Job Is Run](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_platform_event.htm&release=264.0.0&type=5)**  
    You can design a flow that has elements that are dependent on the results of a Batch Management job that's run in the same flow. The flow can be paused using a Wait element when the job is running and resumed after the run is complete.
- **[What Happens if I Modify or Delete an Object Associated with a Batch Job?](https://help.salesforce.com/s/articleView?id=ind.concept_batch_job_object_name_faq.htm&release=264.0.0&type=5)**  
    If the associated object name or object field names are modified or deleted, the batch job fails. Delete the batch job and then create another batch job and specify the new or updated object. Or your admin can use the Metadata API to update the batch job definition for the object.

#### See Also

- [Batch Management Workflows](https://help.salesforce.com/s/articleView?id=ind.concept_workflow.htm&release=264.0.0&type=5 "Batch Management has two distinct workflows: configuring a batch job for a business process and the automated workflow of batch job runs. Review the steps involved in each workflow for an overview of how to work with Batch Management.")
- [Key Batch Management Terms](https://help.salesforce.com/s/articleView?id=ind.concept_batch_key_terms.htm&release=264.0.0&type=5 "Review the key terms that you come across while working with Batch Management.")
- [Schedule the Batch Job to Run](https://help.salesforce.com/s/articleView?id=ind.task_case_scheduled_flow.htm&release=264.0.0&type=5 "Now that the Process Closed Cases batch job is created, a scheduled flow must be created to run this batch job. The batch job processes the Deleted Closed Cases flow.")