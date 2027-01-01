---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2b1befa4703f1b7869a152612d0622ef6376ebb2da2fb8bc5c2ead5cb77cd88
title: Get Your Org Ready for Life Sciences Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_get_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_get_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f34579524596e4c79b8b2be6ce52d8258b54f069806f1b336b736560aa38c356
description: Before you create a Life Sciences workflow, complete these steps.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Life Sciences Workflows

Before you create a Life Sciences workflow, complete these steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76906e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76906e66 ">To access and work with Life Sciences Customer Engagement data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76906e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76906e66 ">To update permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76906e66 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. Assign users a permission set that includes the Use Life Sciences Workflow Management permission.
2. To make sure that users can see and work with workflow configurations, [enable permissions for these objects](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US) in the correct permission sets.
    
    - Life Science Custom Scripts
    - Life Science Stage Actions
    - Life Science Stage Objects
3. Grant users access to the workflow progress bar and data on the record detail page in one of these ways. If you skip this step, users encounter errors when trying to access workflow data.
    1. [Update the sharing settings](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US) for these objects and set the default internal access to **Public Read Only**.
        
        - Life Science Custom Script
        - Life Science Stage Action
        - Life Science Stage Object
    2. Alternatively, share these records with each user manually.
4. Activate trigger handlers for Life Sciences Customer Engagement workflows from the Admin Console. See [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.").
    1. To enforce workflow-based permissions, activate the StagePathPermissionsHandler trigger handler.
    2. To prevent users from being blocked and encountering errors when you deactivate or delete workflows, also activate the LifeSciStagePathCtrlByHandler and LifeSciStageOpCtrlByHandler trigger handlers.
5. Set up the configurations for the workflow to work in the Life Sciences Cloud mobile app.
    1. [Set up object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") for all workflow objects.
        
        - Life Science Stage Action
        - Life Science Stage Object
        - Life Science Stage Operation
        - Life Science Stage Operation Action
        - Life Science Stage Operation Condition
        - Life Science Stage Path
        - Life Science Stage Value
    2. [Generate a metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.") to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access.