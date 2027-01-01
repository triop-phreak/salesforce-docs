---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43f0a265521c8b6a2ec9888e9365dac0284e24ab3be8b6edc378492f6bac3333
title: Set Up Geolocation-Based Actions for Field Service Mobile Workers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_lba_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_lba_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f53ce3debfdd7f61a947d5b0389147fff29772af57bc06bb9734073c111d51b0
description: Automate actions based on the location of your mobile workers. Prompt your mobile workers to complete the actions before or after their service appointments and also at other locations like dispatch centers (service territory or service territory members).
products:
  - Field Service
release: "264"
---
# Set Up Geolocation-Based Actions for Field Service Mobile Workers

Automate actions based on the location of your mobile workers. Prompt your mobile workers to complete the actions before or after their service appointments and also at other locations like dispatch centers (service territory or service territory members).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d154743e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154743e78 ">To create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154743e78 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d154743e78 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d154743e78 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

Geolocation-based actions are currently not supported for service resources of type crew. in the Field Service mobile app. For more information, contact Salesforce customer support.

## Give Mobile Workers Permissions

1. From Setup, in the Quick Find box, enter Users, and then select **Profiles**.
2. Edit the required profile.
3. From the General User Permissions section, select **Run Flows**.
4. From the Standard Object Permissions section, give Read and Edit permissions for the Geolocation Based Actions object.

## Add the Related List

1. From the object management settings for service appointments, go to Page Layouts.
2. Open the mobile worker’s page layout.
3. Drag Geolocation Based Actions into the Related Lists section.
4. For validation purposes, repeat steps 1 to 3 for the Salesforce admin’s page layout.
5. In the mobile app and in the desktop application, open a service appointment record and verify that you can see the related list.

## Create a Geolocation-Based Action

You can manually create a specific action for a mobile worker.

To set up an automation that lets you create actions at scale for all of your mobile workers, see [Automate Geolocation-Based Actions](https://help.salesforce.com/s/articleView?id=service.mfs_lba_automate.htm&release=264.0.0&type=5 "Set up a flow to automate your actions at scale for all your mobile workers.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

If you manually create a geolocation-based action for a specific service appointment instead of using a flow, make sure you set the owner as the assigned service resource’s user.

Geolocation-based action supports service territory and service territory members. You can assign geolocation-based action objects to service territory members linked to the service resource. You can also directly assign the objects to service territories associated with those members. In either case, the location-based actions will function just as they do for service appointments.

1. From the App Launcher, find and select **Service Resources**.
2. Select the required service resource.
3. In the Geolocation-Based Actions related list, click **New**.
4. Enter a name and a description.
5. For Action Type, select one of these options.
    - **Platform Alerts**: Silently logs a timestamp based on the mobile worker’s location when they arrive or leave a job site.
    - **View Records**: When the mobile worker arrives or leaves a jobsite, a record opens.
    - **Quick Actions**: When the mobile worker arrives or leaves a jobsite, a quick action pops up.
6. For Action Data, provide the JSON format according to the selected action type.
    - For the Platform Alert action type, if you leave this field empty the invocation timestamp is updated or you can enter the JSON format of the API name of the quick action, for example, {"quickAction": "quick\_action\_name"}. Your mobile screen flow runs automatically when you open the app, based on your input.
    - For the View Record action type, enter the JSON format of the ID of the record. For example, {"viewRecord": "1WLxx000000003FGAQ"}.
    - For the Quick Action action type, enter the JSON format of the API name of the quick action as it’s shown in the page layout. For example, {"quickAction": "Global.LogACall"}.
        
        Quick actions must be of type Flow, Lightning Web Component, or Create and Update Record.
        
        To find the API name of a quick action in Object Manager, open the Service Appointment object and click **Page Layouts**. Open the mobile worker’s page layout and hover over the required quick action. The API name is shown as the Name of the action in the tooltip. In this example, the API name is ServiceAppointment.SendEmail.
        
        ![API name in the page layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_quick_action_api_name.png)
7. For Radius, enter the distance in meters from the location of the associated object that triggers the action. The minimum radius is 100 meters.
8. To determine whether this action is triggered when the mobile worker arrives or leaves the jobsite, for Trigger Type, select **Enter** or **Exit**.
9. To see the Geolocation Based Actions records, from the App Launcher, find and select **Geolocation Based Actions**.
    
    If you can’t see Geolocation Based Actions in the App Launcher, review the tab settings.
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Profiles**.
    2. Edit the required profile.
    3. Click **Object Settings**.
        
        If you can’t see this option, follow the instructions in [Enable the Enhanced Profile User Interface](https://help.salesforce.com/s/articleView?id=platform.users_profiles_about_enhanced_ui.htm&language=en_US).
    4. Set the Tab Settings of Geolocation Based Actions to **Default On**.

Now that you understand how geolocation-based actions work, you can set up a flow to [automate your actions](https://help.salesforce.com/s/articleView?id=service.mfs_lba_automate.htm&release=264.0.0&type=5 "Set up a flow to automate your actions at scale for all your mobile workers.") at scale for all of your mobile workers.