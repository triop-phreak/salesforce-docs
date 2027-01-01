---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fa94d36a684f3bfa66806170b23f4427f8aef26296cc3e19ef592097412abc6
title: Create a Workflow in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_workflows_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_workflows_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 751049495e48fab33f3655dd682c084116c382bf52f2979fa2ccb14e52809ab9
description: Create a workflow to set the order of when to execute data streams, reports, and actions. You can also chain workflows together so that the end of the workflow initiates the next workflow.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Workflow in Marketing Cloud Intelligence

Create a workflow to set the order of when to execute data streams, reports, and actions. You can also chain workflows together so that the end of the workflow initiates the next workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88982e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88982e41 ">To create a workflow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88982e41 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. On the Connect & Mix tab, select **Workflows**.
2. Click **Add New**.
3. Name the workflow, and select **Enable**.
4. To run the data streams only after the workflow is triggered, select **Convert all Data Streams to run only in Workflows**. For example, if a data stream receives a file via delivery information, the file processes after the workflow triggers.
5. To schedule the workflow, set the frequency and time.
6. In the Flow area, double-click an empty space.
7. Select the type of entity to include in the workflow: data stream, action, report, system event, or another workflow.
8. Select which entities to include in the workflow. An entity can be in multiple workflows.
9. Click **Add**.
10. To create more workflows, repeat the same process.
11. To connect between workflows, drag the cursor from the first workflow to the one you’re connecting it to.
    
    ![Worflow example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_workflow_example.png)
    
    By default, if an entity in a workflow fails, the entire workflow doesn’t run. To enable the workflow to continue even if an entity fails, hover over the entity, click **Settings**, and select **Continue workflow on failure**.
12. Click **Save & Execute**.