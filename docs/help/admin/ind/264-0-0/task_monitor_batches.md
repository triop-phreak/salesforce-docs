---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc8279b1fba8d00aa818f4289bd7fb86b9d24165fc1b2688370a699aaeaa24fa
title: Monitor Your Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_monitor_batches.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_monitor_batches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0791d7f7583a7ba87befe5784e94aa881da61bd3dfb8d062ec2fa17de413be14
description: Monitor the status and health of your batch jobs using Monitor Workflow Services. You can monitor each instance of a batch job run and drill down to view details about each batch job part.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Monitor Your Batch Jobs

Monitor the status and health of your batch jobs using Monitor Workflow Services. You can monitor each instance of a batch job run and drill down to view details about each batch job part.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d687e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d687e58 ">To monitor batch jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d687e58 "><span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5">View permissions information.</a>
              </span></td>

          </tr>
        </tbody>
      </table>

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search and select **Monitor Workflow Services**.
    
    This list displays all batch job run instances that have run to date.
    
    ![Monitor Workflow Services](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/monitoring.png)
3. Select the batch job run instance that you want to view.
    
    The name of the batch job run instance is same as the batch job's name.
4. On the Details tab, view the details of the batch job.
    
    In the Parameters section, view the values that were provided for the business flow and batch job input variables when the batch job was run.
5. To view the list of all batch job parts that were run, view the Tasks tab.
    
    You can click each task to view the details for each batch job part.
6. To view the list of records that the batch job couldn't process, view the Failed Records tab.

#### See Also

- [Batch Management Workflows](https://help.salesforce.com/s/articleView?id=ind.concept_workflow.htm&release=264.0.0&type=5 "Batch Management has two distinct workflows: configuring a batch job for a business process and the automated workflow of batch job runs. Review the steps involved in each workflow for an overview of how to work with Batch Management.")
- [Key Batch Management Terms](https://help.salesforce.com/s/articleView?id=ind.concept_batch_key_terms.htm&release=264.0.0&type=5 "Review the key terms that you come across while working with Batch Management.")
- [Schedule the Batch Job to Run](https://help.salesforce.com/s/articleView?id=ind.task_case_scheduled_flow.htm&release=264.0.0&type=5 "Now that the Process Closed Cases batch job is created, a scheduled flow must be created to run this batch job. The batch job processes the Deleted Closed Cases flow.")