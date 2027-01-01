---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41f0efad9e93329c3ba24feecb860947d30759cf31185bee3fbb9ed7197958fa
title: Create a Regrello Pipeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_agentforce_operations_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9767fdf812c3e66932172c711026320b4a51f92cee59fd3e4f48986809acfa2
description: Create a pipeline in the Pipeline wizard to build an event log from a Regrello blueprint's workflow execution data.
products:
  - Data 360
release: "264"
---
# Create a Regrello Pipeline

Create a pipeline in the Pipeline wizard to build an event log from a Regrello blueprint's workflow execution data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5460e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5460e55 ">To create a data pipeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5460e55 ">An Analyst license</td>

          </tr>
        </tbody>
      </table>

Make sure that workflow execution data streams into Salesforce Data 360. See [Connect Regrello with Apromore](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations.htm&release=264.0.0&type=5 "Analyze processes that run in Regrello directly in Apromore without writing code or manually exporting data.").

1. In the Apromore Portal, click **Pipelines**, and then click **Add pipeline**.
2. From the dropdown menu, select **Pipeline wizard**.
3. In the Create pipeline page, from the **Select pipeline type** dropdown menu, select **Regrello**.
4. Select the blueprint that you want to analyze.
    
    If there aren't any blueprints available, the wizard displays an empty-state message. Select one blueprint at a time.
5. Review the process attributes.
    
    The wizard maps each attribute automatically as a case attribute or an event attribute. You can't remove required attributes, but you can keep or remove optional ones.
6. Enter a name for the event log and select the folder where you want to store it.
7. Click **Create pipeline**.
    
    To review or adjust the mapping before creating the pipeline, click **Customize in ETL**. See [Create a Data Pipeline](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_create.htm&release=264.0.0&type=5 "Build a data pipeline by using a block-based builder. You extract data from sources, shape it by using component blocks, and format it into an event log by using a process log block.").

The pipeline runs every hour and appends new execution data to the same event log. To monitor the blueprint, open it in Regrello and select **Monitor with Apromore**. See [Monitor a Regrello Workflow](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_monitor.htm&release=264.0.0&type=5 "Open a blueprint's default Apromore dashboard from Regrello to review workflow and task metrics.").