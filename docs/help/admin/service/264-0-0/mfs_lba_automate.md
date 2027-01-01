---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7351efe726549959fa437839693df8f56b8635b0826a56d0b6f79a908f597b46
title: Automate Geolocation-Based Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_lba_automate.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_lba_automate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 405d1f2998db8595109099538de132af59af7e0c3575fda1c0f4ea8e3e3347a4
description: Set up a flow to automate your actions at scale for all your mobile workers.
products:
  - Field Service
release: "264"
---
# Automate Geolocation-Based Actions

Set up a flow to automate your actions at scale for all your mobile workers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62453e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62453e77 ">To create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62453e77 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62453e77 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62453e77 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62453e77 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62453e77 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Create the Flow

Create a flow for the geolocation-based actions that your mobile workers can see. Setting up a flow helps you automate the location-based actions so that you don’t need to add the actions to individual service appointments.

1. From Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch** and click **Next**.
4. Select **Record-Triggered Flow** and click **Create**.
5. In the Configure Start window, determine when the flow is triggered.
    1. For Object, find and select **Service Appointment**.
    2. For Trigger the Flow When, select **A record is created or updated**.
    3. For Optimize the Flow for, select **Actions and Related Records**.
6. Click **Save**.
7. Enter a label.
    
    API Name is populated based on the label you entered.
8. Save the flow.

## Create the Resources for the Flow

1. Open the Toolbox.
2. Create a resource for the assigned resource record.
    1. For Resource Type, select **Variable**.
    2. Enter an API name, for example AssignedResourceRecord.
    3. For Data Type, select **Record**.
    4. For Object, find and select **Assigned Resource**.
    5. Select **Available for Input** and **Available for Output**.
3. Create a resource for the geolocation-based action that’s triggered when the mobile worker enters the geofence.
    1. For Resource Type, select **Variable**.
    2. Enter an API name, for example, EnterGeolocationAction.
    3. For Data Type, select **Record**.
    4. For Object, find and select **Geolocation Based Action**.
    5. Select **Available for Input** and **Available for Output**.
4. Create a resource for the geolocation-based action that’s triggered when the mobile worker exits the geofence.
    1. For Resource Type, select **Variable**.
    2. Enter an API name, for example, ExitGeolocationAction.
    3. For Data Type, select **Record**.
    4. For Object, find and select **Geolocation Based Action**.
    5. Select **Available for Input** and **Available for Output**.
5. Create a resource for the collection of geolocation-based actions.
    1. For Resource Type, select **Variable**.
    2. Enter an API name, for example, GeolocationActions.
    3. For Data Type, select **Record**.
    4. For Object, find and select **Geolocation Based Action**.
    5. Select **Available for Input** and **Available for Output**.
    6. Select **Allow multiple values (collection)**.

## Add Elements to the Flow

You can add only one geolocation-based action that’s triggered before a service appointment and one that’s triggered after.

1. Add a Get Records element for the assigned resources.
    1. Enter a label, for example, Get Assigned Resource.
    2. Enter an API Name, for example, GetAssignedResource.
    3. For Object, find and select **Assigned Resource**.
    4. For Condition Requirements, select **All Conditions Are Met (AND)**.
    5. For Field, find and select **ServiceAppointmentId**.
    6. For Operator, select **Equals**.
    7. For Value, find and select the service appointment record, and then find and select **Service Appointment Id**.
        
        The value looks like this when you click it: {!$Record.Id}.
    8. For How Many Records to Store, select **Only the first record**.
    9. For How to Store Record Data, select **Choose fields and assign variables (advanced)**.
    10. For Where to Store Field Values, select **Together in a record variable**.
    11. For Record, find and select the variable that you created for the assigned resource record. In our example, that’s the AssignedResourceRecord variable.
    12. For Select Assigned Resource Fields to Store in Variable, add the ServiceResourceId field.
2. Add a Decision element that checks whether an assigned service resource exists.
    1. Enter a label, for example, Is Service Resource Assigned?.
    2. Enter an API Name, for example, IsServiceResourceAssigned.
    3. Set up the decision so that the flow ends if no resource is assigned and continues if a resource is assigned. To determine whether an assigned resource exists, for Resource, find and select the variable that you created for the assigned resource record. In our example, that’s the AssignedResourceRecord variable. For Operator, select **Is Null**, and for Value, find and select **False**.
3. Add a Get Records element for the geolocation-based actions.
    1. Enter a label, for example, Get Geolocation-Based Actions.
    2. Enter an API Name, for example, GetGeolocationBasedActions.
    3. For Object, find and select **Geolocation Based Action**.
    4. For Condition Requirements, select **All Conditions Are Met (AND)**.
    5. For Field, find and select **ReferenceRecordId**.
    6. For Operator, select **Equals**.
    7. For Value, find and select the service appointment record, and then find and select **Service Appointment Id**.
        
        The value looks like this when you click it: {!$Record.Id}.
    8. For How Many Records to Store, select **All records**.
    9. For How to Store Record Data, select **Choose fields and assign variables (advanced)**.
    10. For Record Collection, find and select the variable that you created for the collection of geolocation-based actions. In our example, that’s the GeolocationActions variable.
    11. For Select Geolocation Based Action Fields to Store in Variable, add the ActionType, Name, and TriggerType fields.
    12. Select **When no records are returned, set specified variables to null**.
4. Add a Decision element that checks whether there are any geolocation-based actions that are associated with this service resource.
    1. Enter a label, for example, Has Geolocation-Based Actions?.
    2. Enter an API Name, for example, HasGeolocationBasedActions.
    3. Set up the decision so that the flow ends if actions exist and continues if none exist. To determine whether an action exists, for Resource, find and select the variable that you created for the collection of geolocation-based actions. In our example, that’s the GeolocationActions variable. For Operator, select **Is Null**, and for Value, find and select **True**.
5. Add a Create Records element for the actions that are triggered when the mobile worker enters a geofence.
    1. Enter a label, for example, Create Enter Action.
    2. Enter an API Name, for example, CreateEnterAction.
    3. For How to set record field values, select **Manually**.
    4. For Object, find and select **Geolocation Based Action**.
    5. For ActionData:
        
        If this flow is triggered by a platform alert, don’t fill in the ActionData.
        
        If this flow opens a record, enter the ID of the record in JSON format. For example, {"viewRecord": "1WLxx000000003FGAQ"}.
        
        If this flow launches a quick action, enter the API name of the quick action in JSON format as it’s shown in the page layout. For example, {"quickAction": "Global.LogACall"}. Quick actions must be of type Flow, Lightning Web Component, or Create and Update Record.
        
        To find the API name of a quick action in Object Manager, open the Service Appointment object and click **Page Layouts**. Open the mobile worker’s page layout and hover over the required quick action. The API name is shown as the Name of the action in the tooltip. In this example, the API name is ServiceAppointment.SendEmail.
        
        ![API name in the page layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_quick_action_api_name.png)
    6. For the value of ActionType, find and select **Platform Alert**, **Quick Action**, or **View Record**.
    7. Enter a name.
    8. For the value of Radius, enter the number of meters from a service appointment that triggers the action. The minimum radius is 100 meters.
    9. For the value of TriggerType, find and select **Enter**.
    10. Add the ReferenceRecordId field. For Value, find and select the service appointment record, and then find and select **Service Appointment Id**.
        
        The value looks like this when you click it: {!$Record.Id}.
    11. Select **Manually assign variables**.
    12. For Variable, find and select the variable that you created for the geolocation-based action that’s triggered when the mobile worker enters the geofence. In our example, that’s the EnterGeolocationAction variable. Then find and select the ID of the geolocation-based action.
        
        The value looks like this example when you click it: {!EnterGeolocationAction.Id}.
6. Add a Create Records element for sharing the actions that are triggered when the mobile worker enters a geofence.
    1. Enter a label, for example, Create Enter Action Share.
    2. Enter an API Name, for example, CreateEnterActionShare.
    3. For How to set record field values, select **Manually**.
    4. For Object, find and select **Geolocation Based Action Share**.
    5. For AccessLevel, find and select **Read/Write**.
    6. Add the ParentId field. For Value, find and select the variable that you created for the geolocation-based action that’s triggered when the mobile worker enters the geofence. In our example, that’s the EnterGeolocationAction variable. Then find and select the ID of the geolocation-based action.
        
        The value looks like this example when you click it: {!EnterGeolocationAction.Id}.
    7. Add the RowCause field. For Value, find and select **Manual Sharing**.
    8. Add the UserOrGroupId field. For Value, find and select the variable that you created for the assigned resource record. In our example, that’s the AssignedResourceRecord variable. Then add ServiceResource, RelatedRecord, and User Id.
        
        The value looks like this example when you click it: {!AssignedResourceRecord.ServiceResource.RelatedRecord.Id}.
7. Add a Create Records element for the actions that are triggered when the mobile worker exits a geofence.
    1. Enter a label, for example, Create Exit Action.
    2. Enter an API Name, for example, CreateExitAction.
    3. For How to set record field values, select **Manually**.
    4. For Object, find and select **Geolocation Based Action**.
    5. For ActionData:
        
        If this flow is triggered by a platform alert, don’t fill in the ActionData.
        
        If this flow opens a record, enter the ID of the record in JSON format. For example, {"viewRecord": "1WLxx000000003FGAQ"}.
        
        If this flow launches a quick action, enter the API name of the quick action in JSON format as it’s shown in the page layout. For example, {"quickAction": "Global.LogACall"}. Quick actions must be of type Flow, Lightning Web Component, or Create and Update Record.
    6. For the value of ActionType, find and select **Platform Alert**, **Quick Action**, or **View Record**.
    7. Enter a name.
    8. For the value of Radius, enter the number of meters from a service appointment that triggers the action. The minimum radius is 100 meters.
    9. For the value of TriggerType, find and select **Exit**.
    10. Add the ReferenceRecordId field. For Value, find and select the service appointment record, and then find and select **Service Appointment Id**.
        
        The value looks like this when you click it: {!$Record.Id}.
    11. Select **Manually assign variables**.
    12. For Variable, find and select the variable that you created for the geolocation-based action that’s triggered when the mobile worker exits the geofence. In our example, that’s the ExitGeolocationAction variable. Then find and select the ID of the geolocation-based action.
        
        The value looks like this example when you click it: {!ExitGeolocationAction.Id}.
8. Add a Create Records element for sharing the actions that are triggered when the mobile worker exits a geofence.
    1. Enter a label, for example, Create Exit Action Share.
    2. Enter an API Name, for example, CreateExitActionShare.
    3. For How to set record field values, select **Manually**.
    4. For Object, find and select **Geolocation Based Action Share**.
    5. Add the RowCause and UserOrGroupId fields. For the values of AccessLevel, RowCause, and UserOrGroupId, enter the same values that you entered in the Create Exit Action element.
    6. Add the ParentId field. For Value, find and select the variable that you created for the geolocation-based action that’s triggered when the mobile worker enters the geofence. In our example, that’s the EnterGeolocationAction variable. Then find and select the ID of the geolocation-based action.
        
        The value looks like this example when you click it: {!ExitGeolocationAction.Id}.
9. Save and activate the flow.
10. Run the flow to verify that it works.

The flow created in this example runs every time a new service appointment is created or updated.

When the service resource arrives or leaves the area of a service appointment, the flow creates two associated records for the Geolocation Based Actions object: Create Enter Action and Create Exit Action. The flow prompts the assigned service resource with the defined action. These records are associated with the Service Appointment object and are shared with the service resource.