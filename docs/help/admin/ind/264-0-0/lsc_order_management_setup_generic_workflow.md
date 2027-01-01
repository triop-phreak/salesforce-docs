---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f330e9d9febc0e466d1702a6cb715468f1f3e025b78ceb6c1ab45d444045a6a2
title: Set Up a Workflow for Locking and Unlocking Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_setup_generic_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_setup_generic_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5b3a91560acc519b9cf6bb87483af5eb4b00920b86ad77861640888fdb9325f
description: Configure a workflow on the Quote object to control when quotes and their child records—Quote Line Items and Quote Line Groups—lock, based on the quote's status. The workflow also defines the actions that users can take at each stage. Locking a quote prevents unauthorized changes during critical workflow stages.
products:
  - Life Sciences
release: "264"
---
# Set Up a Workflow for Locking and Unlocking Quotes

Configure a workflow on the Quote object to control when quotes and their child records—Quote Line Items and Quote Line Groups—lock, based on the quote's status. The workflow also defines the actions that users can take at each stage. Locking a quote prevents unauthorized changes during critical workflow stages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57858e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57858e38 ">To set up the workflow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57858e38 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Create the Submit and Request for Unlock actions that appear as buttons on the Quote record page.
    
    See [Create Workflow Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_workflow_actions.htm&release=264.0.0&type=5 "Before configuring stages, create the two workflow actions that appear as buttons on the Quote record page.").
2. Define the stages that a quote passes through and which actions are available at each stage.
    
    See [Create a Workflow Path](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_workflow_path.htm&release=264.0.0&type=5 "Create a workflow path on the Quote object and configure the Draft, Submitted, and Request for Unlock stages to control when quotes are locked and unlocked.").
3. Show reps and managers the quote's current stage.
    
    See [Add the Workflow Path Component to the Quote Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_add_workflow_path_component.htm&release=264.0.0&type=5 "Add the LifeSciStagePathContainer lightning component to see the workflow path details on the Quote record page. This component shows all stages and stage operation actions configured in a workflow path.").
4. Make sure reps change a quote's status only through the workflow action buttons.
    
    See [Restrict the Quote Status Field for Field Reps](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_update_field_rep_permissions.htm&release=264.0.0&type=5 "To restrict field reps from manually changing a quote's status, set the Status field on a quote as read-only. This makes sure a quote's status changes only through the workflow action buttons.").
5. Turn on the trigger that runs the workflow.
    
    See [Enable the Workflow Trigger](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_enable_generic_workflow_trigger.htm&release=264.0.0&type=5 "For triggering the workflow, turn on the StagePathPermissionsHandler trigger.").
6. Grant the sharing access reps must use stage actions.
    
    See [Get Your Org Ready for Quote and Pricing Users](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_get_org_ready_users.htm&release=264.0.0&type=5 "After you turn on Order Management, grant your quote and pricing users the access they need to work. Create custom user profiles, assign permission sets, and configure object-level, field-level, and sharing access so field reps and sales managers can view and edit quotes, pricing data, and related records without permission errors.").

- **[Create Workflow Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_workflow_actions.htm&release=264.0.0&type=5)**  
    Before configuring stages, create the two workflow actions that appear as buttons on the Quote record page.
- **[Create a Workflow Path](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_workflow_path.htm&release=264.0.0&type=5)**  
    Create a workflow path on the Quote object and configure the Draft, Submitted, and Request for Unlock stages to control when quotes are locked and unlocked.
- **[Add the Workflow Path Component to the Quote Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_add_workflow_path_component.htm&release=264.0.0&type=5)**  
    Add the LifeSciStagePathContainer lightning component to see the workflow path details on the Quote record page. This component shows all stages and stage operation actions configured in a workflow path.
- **[Restrict the Quote Status Field for Field Reps](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_update_field_rep_permissions.htm&release=264.0.0&type=5)**  
    To restrict field reps from manually changing a quote's status, set the Status field on a quote as read-only. This makes sure a quote's status changes only through the workflow action buttons.
- **[Turn on the Workflow Trigger](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_enable_generic_workflow_trigger.htm&release=264.0.0&type=5)**  
    For triggering the workflow, turn on the StagePathPermissionsHandler trigger.