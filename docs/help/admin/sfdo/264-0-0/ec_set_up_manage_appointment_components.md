---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96322bccc6152e8a9b4e8587e3f7cf2622e3e0e968e1095dcac8188113e197a8
title: Set Up Your Org for Appointment Topics and Availability in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_manage_appointment_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_manage_appointment_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a7c5ca21dfc55df2966f5efdc051a4288424ab7c1092a623973cfefa1d254b6
description: Get clear guidance at every stage to quickly set up appointment topics, assign staff, and set up their availability. These components significantly reduce the configuration time and potential errors.
products:
  - Education
release: "264"
---
# Set Up Your Org for Appointment Topics and Availability in Education Cloud

Get clear guidance at every stage to quickly set up appointment topics, assign staff, and set up their availability. These components significantly reduce the configuration time and potential errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96412e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96412e78 ">To set up your org and configure apps with Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96412e78 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

Before you set up your org to manage appointments, enable Student Success. See [Set Up the Student Success App](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_student_success_app.htm&language=en_US&type=5).

1. To configure appointment data, provide the required permissions for staff members and system administrators:
    1. From Setup, in the Quick Find box, enter `Permission`, and then select **Permission Sets**.
    2. From the list, find Education Cloud Full Access and click **Clone**.
    3. Enter a label, API name, and description.
    4. Save your changes.
    5. Select your new permission set.
    6. Under Apps, click **Object Settings**.
    7. Select **Engagement Channel Types**, and then click **Edit**.
    8. Under Object Permissions, select **Create**, **Edit**, and **Delete**.
    9. Similarly, provide access to these object fields as shown in the table.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note These object and field permissions aren't included in the Education Cloud Full Access permission set. Add these permissions to your cloned permission set.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <thead class="slds-text-title_caps ">
                  <tr><th class="slds-cell-wrap" scope="col" id="d96412e204">Appointment Data</th>
                  <th class="slds-cell-wrap" scope="col" id="d96412e207">Object</th>
                  <th class="slds-cell-wrap" scope="col" id="d96412e210">Object Permissions</th>
                  <th class="slds-cell-wrap" scope="col" id="d96412e213">Field</th>
                  <th class="slds-cell-wrap" scope="col" id="d96412e216">Required Field Permission</th>
                </tr></thead>
                <tbody><tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">Appointment Categories</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">Appointment Category</td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Create, Read, Edit, Delete</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">All fields</td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">Operating Hours</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">Operating Hours</td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Create, Read, Edit, Delete</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">All fields</td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">Territories</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">Service Territory</td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Create, Read, Edit, Delete</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">All fields</td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">Success Teams</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">
                    <p dir="ltr">Success Team</p>
                  </td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Read</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">
                    <p dir="ltr">IsActive</p>
                    <p dir="ltr">CanSelfSchedule</p>
                    <p dir="ltr">ResourceAssignmentType</p>
                    <p dir="ltr">AccountId</p>
                  </td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">Appointment Topics</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">Work Type Group</td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Create, Read, Edit, Delete</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">All fields</td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">Appointment Topics</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">Work Type</td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Create, Read, Edit, Delete</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">All fields</td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">Appointment Topics</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">Work Type Group Role</td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Read</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">CaseTeamRole</td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">Staff Members</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">Service Resource</td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Create, Read, Edit, Delete</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">All fields</td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Appointment Data" headers="d96412e204">&nbsp;</td>
                  <td class="slds-cell-wrap" data-label="Object" headers="d96412e207">Shift</td>
                  <td class="slds-cell-wrap" data-label="Object Permissions" headers="d96412e210">Create, Read, Edit, Delete</td>
                  <td class="slds-cell-wrap" data-label="Field" headers="d96412e213">All fields</td>
                  <td class="slds-cell-wrap" data-label="Required Field Permission" headers="d96412e216">Read, Edit</td>
                </tr>
              </tbody></table>
    10. Save your changes.
    11. Make sure that the permission set is assigned to the staff members and system administrators.
2. For school administrators to set up appointment scheduling topics, assign staff, and complete necessary prerequisites, configure the Manage Appointments page for the Student Success app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note If there are no customizations required, you can use the Manage Appointments standard page.
    
    1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
    2. Click **New**.
    3. Select **App Page** and then click **Next**.
    4. For Label, enter Manage Appointments and then click **Next**.
    5. Select **One Region** and click **Done**.
    6. From the Components list, drag the **Manage Appointments** component onto the canvas.
    7. If needed, customize the display names for the Appointment Topics, Staff Members, Engagement Channels, Appointment Categories, Operating Hours, Territories, and Success Teams tabs.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note The customized display name isn't used for the New or Edit window titles or field names.
    8. Select the optional fields to show on the page.
    9. Save your changes.
    10. Click **Activate**, and add the Manage Appointments page to the Student Success app.
    11. Save your changes.
3. To manage an advisor’s own and their colleagues' availability, configure the Manage Availability page for the Student Success app.
    1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
    2. Click **New**.
    3. Select **App Page** and then click **Next**.
    4. For Label, enter Manage Availability and then click **Next**.
    5. Select **One Region** and click **Done**.
    6. From the Components list, drag the **Manage Availability** component onto the canvas.
    7. If needed, customize the display names for the Appointment Topics, Engagement Channels, and Territories tabs.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note The display name isn't used for the New or Edit window headings or field names.
    8. Select the optional fields to show on the page.
    9. When configuring availability, to show appointment topics based on the selected staff (service resource), select **Filter topics by case team roles**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
        
        Note The filtering is based on the roles assigned to staff (service resources) through predefined case teams. Roles associated with staff as part of individual case team member addition in a student’s advising case are not considered.
    10. Save your changes.
    11. Select **Activate**, and add the Manage Availability page to the Student Success app.
    12. Save your changes.