---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9e6aad99072ef517ddfb31832e9ed0e386d900b12303f783db463e09d40a4e0
title: Configure Life Sciences Workflow Paths
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_configure_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_configure_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7b80f1dba0c83ca315a9f244a9bf1e6ccbb67334deecdf020c3326e73803b0e
description: Create workflow paths for each object and record type to meet your business needs. At each stage of the record’s lifecycle, define user permissions and the actions that users can take.
products:
  - Life Sciences
release: "264"
---
# Configure Life Sciences Workflow Paths

Create workflow paths for each object and record type to meet your business needs. At each stage of the record’s lifecycle, define user permissions and the actions that users can take.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102761e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102761e66 ">To configure workflow paths:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102761e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Considerations

- Before activating a record type-specific path, make sure that the record type path has an applicable workflow. Other record types without a configured path can be locked for create, edit, and delete operations. An existing path created before record types were added can apply to all record types. See [Considerations for Life Sciences Workflows](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_considerations.htm&release=264.0.0&type=5 "When you configure a Life Sciences workflow, keep these considerations in mind.")
- A child stage operation in a Managed Event workflow can control Managed Event Participant records related through the child's MngEventId field. Selecting this child object controls participant record permissions; it doesn't change permissions on the referenced Account or User record. Set create, edit, and delete permissions explicitly for each child object at each relevant stage. A permission on the parent event isn't a substitute for a child-operation setting. Salesforce access and applicable child-object validations still apply. If the child also has its own workflow, the most restrictive applicable workflow permissions take effect.
- Before activation, verify that every configured stage has an operation, role-specific actions are assigned to the intended operation, priorities resolve overlapping conditions correctly, and child permissions match the process. Test with the intended end users as well as an administrator. For Managed Event, also verify the Concluded Event Status setting independently of the stage labels.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Workflow Configuration**, and then select **Workflow Paths**.
3. Click **New**, and give the workflow path a name.
4. Select the object and record type to create the workflow path for.
    
    For Event Management, select Managed Event and the intended event record type.
5. To determine the stages in the workflow path, select the controlling picklist field.
    
    The workflow builder shows stages for each picklist value that's assigned to the controlling field for that object and record type.
    
    For Managed Events, use Status as the controlling field.
6. To open the workflow builder and define the workflow path, click **Continue**.
    
    The workflow builder opens on the first stage of the workflow. To select a different stage, click its name in the progress bar at the top of the page.
7. Define a stage operation, which groups the conditions that control the permissions users have and the actions they can take on records in this stage.
    1. Under Stage Operations, click the plus icon.
    2. Name the operation.
    3. Select whether users can create, edit, or delete records at this stage when conditions are met.
        
        Standard Salesforce object and field-level permissions still apply.
    4. Enter a priority for this operation.
        
        When multiple stage operations apply to a record, the highest priority operation takes precedence, and users are granted those permissions.
    5. Save your changes.
8. Define stage operation conditions that must be met to grant users permissions and show configured actions for this stage and operation.
    1. Select **Stage Operation Conditions**, and then click the plus icon.
    2. Select the field to evaluate.
        
        You can select fields on this object or a related object.
    3. Set the operator for the condition, and enter the required field value.
    4. Add more conditions as needed.
        
        All conditions must be met to grant permissions and actions.
9. Define the stage operation actions, which determine the actions that users can perform when conditions are met for this stage.
    1. Select **Stage Operation Actions**.
    2. Click **Add Actions**, and then select the type of action to add.
    3. Select the actions to add to the page, and then save your changes.
    4. Add more actions as needed. To reorder the actions, use the arrows.
10. In the Other Permissions tab, grant users access to Salesforce Files so that users can manage documents and attachments at this stage when conditions are met.
    - To prevent users from working with documents and attachments, select **Salesforce Files** but don't select any permissions.
    - To enable users to work with documents and attachments, select **Salesforce Files**, and then select whether users can create, edit, or delete files.
11. Add or edit other stage operations for this stage, if needed.
    1. To add another parent stage operation, click the plus icon next to Stage Operations.
    2. To add a child stage operation, click the plus icon next to a stage’s name.
        
        Child stage operations control access to child objects of the workflow path's object.
        
        For example, in an Inquiry workflow path, create a child stage operation to control when users can create, edit, or delete Inquiry Question records.
    3. To edit a stage operation, select it under Stage Operations, and then click the pencil icon.
    4. To delete a stage operation, select it under Stage Operations, and then click the trash can icon.
    5. To clone a stage operation and make minor changes, select it under Stage Operations, and then click the copy icon.
12. Similarly, configure at least one stage operation for each stage in the workflow.
    
    When a stage is configured, a green checkmark appears in the progress bar.
13. After your workflow is complete, activate it to make it available to that object or object type, or save your changes and activate it later.
14. To create a copy of this workflow path, click **Clone**.

#### See Also

- [Considerations for Life Sciences Workflows](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_considerations.htm&release=264.0.0&type=5 "When you configure a Life Sciences workflow, keep these considerations in mind.")