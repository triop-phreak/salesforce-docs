---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c27f32f9a5fe58e77249ab3be63d27042e80c49e085a37edcd1c408ae64033f7
title: Configure an Experience Cloud Site for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_set_up_an_experience_cloud_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_set_up_an_experience_cloud_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69079dbec1d998a90fe3d03139c876df16da57576eb9a8414cf9d75ef552dc14
description: Configure the Experience Cloud site for your advanced therapy console. Create users who can access the site and customize the Digital Experience site per your requirements.
products:
  - Life Sciences
release: "264"
---
# Configure an Experience Cloud Site for Advanced Therapy Management

Configure the Experience Cloud site for your advanced therapy console. Create users who can access the site and customize the Digital Experience site per your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250926e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250926e66 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250926e66 ">Create and Set Up Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250926e66 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250926e66 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Create Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&language=en_US)

## Create Site Users

1. In the digital site, click **Administration**, and then click **Salesforce Setup**.
2. From the App Launcher, find and select **Advanced Therapy Management**.
3. Create an account record with Person Account record type.
    
    Create a corresponding contact record.
4. In the highlights panel of the contact record, click **Dropdown** then click **Enable Customer User**.
5. On the New User page in Setup, enter your email and a unique username that's different from your email.
6. In User License, select an Experience Cloud user license.
    
    For example, select External Apps Login.
7. In Profile, select an Experience Cloud profile.
    
    For example, select External Apps Login User.
8. Save your changes.
9. In the Related List of the new user, click **Permission Set Assignments**.
10. Move the Multi-Step Scheduling, Health Cloud Foundation, and Health Cloud Advanced Therapy Orchestration permission sets from the Available Permission Sets to Enabled Permission Sets.
11. Save your changes.

## Enable Assessment Tasks and Action Plans for Portal Users

Enable Experience Cloud site users to fully access and manage Assessment Tasks and Action Plans in the Advanced Therapy Orchestration workflow. The Industries Visit and Action Plan permission set licenses aren’t required for each portal user because access to these capabilities is included with the External Apps for Health Cloud entitlement.

1. Configure Assessment Task Access for Portal Users
    
    To enable portal users to access and operate on Assessment Tasks within the Advanced Therapy Orchestration workflow, configure the required user permissions and object access at the profile level.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The portal user must have an Experience Cloud license. For example, Customer Community Plus or Partner Community. A separate Industries Visit permission set license isn't needed.
    
    1. From Setup, enter Profiles and select the portal user profile.
        
        For example, Customer Community Plus or Partner Community.
    2. In the User Permissions section, select the **Manage Industries Visit** user permission.
    3. In the Object Settings section, enable CRUD (Create, Read, Update, Delete) access to the **Assessment Task** object.
    4. Save your changes.
        
        After completing these steps, portal users can create, view, and close Assessment Tasks generated during the enrollment experience without requiring an individual Industries Visit permission set license assignment.
2. Configure Action Plan Access for Portal Users
    
    To enable portal users to access and operate on Action Plans as part of the Advanced Therapy Orchestration workflow, create and assign a Permission Set with the required permissions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note A separate Action Plan permission set license isn't required.
    
    1. From Setup, in the Quick Find Box, enter Permission Sets and click **New**.
    2. If necessary, enter a label and a description.
    3. Select the License as **Health Cloud for Experience Cloud Sites**.
    4. Save your changes.
    5. In System, click **System Permissions**.
    6. To enable the system permission, select **Permission to Access the Action Plan feature**.
    7. Save your changes, and in the Save Changes confirmation screen, click **Save**.
    8. Go back to the Permission Set Overview page, in the Apps section, click **Object Settings**.
    9. On the Object Settings page, find and select **Action Plans**, then **Edit**.
    10. Enable the read access, and save your changes.
    11. Similarly, enable **Read** access for Action Plan Templates, and enable **View All Fields**.
    12. Save your changes.
    13. Assign these permission sets to the portal user(s).
        
        After completing these steps, portal users can access Action Plans generated during the enrollment experience without requiring an individual Action Plan PSL assignment.

### Configure Menu Items in Experience Cloud

Use your Experience Cloud site's navigation settings to create custom labels, link to internal or external URLs, and manage menu items. Custom navigation streamlines user journeys, improves site organization, and helps users find information more easily.

1. From Setup, enter All Sites and then select **All Sites**.
2. Click **Builder**.
3. Click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/experience_cloud_settings_gear_icon.png), and then click **Navigation**.
4. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/actions_button.png) next to the Default Navigation, and then click **Edit**.
5. In the Menu Editor, click **Add Menu Item**.
6. Enter a name for the menu item. For example, enter Work Type Extension.
7. In Type, select **Salesforce Object**.
8. Select the object type. For example, select **Work Type Extension**.
9. In Default List View, select all records of this object. For example, select **All Work Type Extensions**.
10. Click **Publicly Available**.
11. Click **Save Menu**.
12. Repeat steps to add more objects to the menu items.
13. From Builder, click ![Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/experience_cloud_component.png), and drag the Appointment Slots component onto an editable part of the page.
14. From the top-right corner of the Digital Site page, click **Publish**, **Publish**, and **Got It**.

### Create Sharing Rules

Use the Sharing Settings in your Salesforce org to create sharing rules to grant specific users or groups access to records.

1. From Setup, in the Quick Find Box, enter Sharing Settings, then select **Sharing Settings**.
2. Click **New**.
3. Create sharing rules for these objects:
    
    - Account
    - Action Plan Template
    - Advanced Therapy Field Optionality Override
    - Care Program
    - Geo Country
    - Operating Hours
    - Orchestration Runs
    - Orchestration Stages
    - Orchestration Steps
    - Orchestration Work Items
    - Service Territory
    - Service Territory Relationship
    - Shift
    - Work Procedure
    - Work Type
    - Work Type Service Territory Scheduling Priority
    - Work Type Step Lead Time Override
    
    For more information, [Create Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&language=en_US).