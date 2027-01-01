---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66ef76f1f3c0b5a673d8da5f18030528a1f6f8510a4d066313483ecf4ab45148
title: Set Up Store Visit Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_setup_generic_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_generic_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c259401d26c57e0daa904e0471fb7bee59555b009ad74fc7f47241db1460c910
description: "Workflow governs what a field rep can do to a visit at each stage of a store check, and it can capture the rep's location when a visit starts and ends. Configuration is stage-based: reps can create, edit, or delete a visit while it's in Planned or In Progress status, but after a visit reaches the Completed status, the record locks and can't be edited. A rep can't retroactively change what happened during a completed store check."
products:
  - Life Sciences
release: "264"
---
# Set Up Store Visit Workflow

Workflow governs what a field rep can do to a visit at each stage of a store check, and it can capture the rep's location when a visit starts and ends. Configuration is stage-based: reps can create, edit, or delete a visit while it's in Planned or In Progress status, but after a visit reaches the Completed status, the record locks and can't be edited. A rep can't retroactively change what happened during a completed store check.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d259327e36">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d259327e36 ">To set up Store Check workflow:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d259327e36 ">Life Sciences Commercial Admin</td>

        </tr>
      </tbody>
    </table>

Complete these tasks in order to set up the workflow.

1. **[Add Stage Progression Component on Visit Page](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_add_stage_progression.htm&release=264.0.0&type=5)**  
    Add the stage path container component to the Visit record page, so the workflow's stage progression is visible on the record.
2. **[Create Geolocation Tracking Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_geolocation_actions.htm&release=264.0.0&type=5)**  
    Define the workflow actions that your field reps trigger to start and end geolocation tracking.
3. **[Configure Workflow Paths](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_workflow_paths.htm&release=264.0.0&type=5)**  
    Configure workflow paths that manage state transitions for a specific Visit record type, such as Store Check.