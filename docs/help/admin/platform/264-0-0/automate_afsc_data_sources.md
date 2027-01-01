---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e574099a5ccf9538db9147fcd2206f1fd7d0577c8fa3dd06a575b3111391ef42
title: Data Sources in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_data_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b230d3bb83e154918a699027e8ed1a2c8fcaceca46e50c46abeb33f0f5531e62
description: Data sources are tables of structured reference data, such as supplier lists, customer catalogs, or parts databases. Admins import data sources into Regrello so users can look up and validate that data in workflows and tasks.
products:
  - Cross Cloud
release: "264"
---
# Data Sources in Regrello

Data sources are tables of structured reference data, such as supplier lists, customer catalogs, or parts databases. Admins import data sources into Regrello so users can look up and validate that data in workflows and tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d27722e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d27722e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Adding Data Sources

Add data sources to your workspace by using a CSV file or a REST API connection. You can create, edit, and delete data sources from the Admin page. When configuring a data source, grant access to AI agents so they can reference that data during task execution. Learn more in [Manage Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources_manage.htm&release=264.0.0&type=5 "Add and update external data sources in Regrello.").

## Using Data Sources in Workflows

After you add a data source to your workspace, you can add it as a field in your blueprints. When a workflow runs, users see the data source as a searchable table where they can select rows to validate information or share data with other tasks. Learn more in [Use Data Sources in Blueprints and Workflows in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources_use.htm&release=264.0.0&type=5 "Add data source fields to tasks, and select rows from a data source when completing work in Regrello.").

To learn more, explore these links.

- **[Manage Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources_manage.htm&release=264.0.0&type=5)**  
    Add and update external data sources in Regrello.
- **[Use Data Sources in Blueprints and Workflows in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources_use.htm&release=264.0.0&type=5)**  
    Add data source fields to tasks, and select rows from a data source when completing work in Regrello.

#### See Also

- [Task Types in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_tasks_configuring.htm&release=264.0.0&type=5 "Choose the task type that matches the work you want to accomplish. Learn how to create standard tasks, approval tasks, and email notification tasks.")
- [AI Agent Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_limits.htm&release=264.0.0&type=5 "Review AI agent limitations and considerations before assigning a task to an agent.")
- [Assign a Task to an AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_ai_agent.htm&release=264.0.0&type=5 "Assign a task to an AI agent in Regrello and provide the inputs needed for reliable completion.")