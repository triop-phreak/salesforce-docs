---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 778372968adcb641389d97c6f7bb6667c78a091ee0573bd112c4b48223d33c8d
title: Cost-Effective Alternative for Creating Service Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_schedule_resources_platform_starter_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_schedule_resources_platform_starter_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17cabe20f435b4bf5de4070e29ad5f8c05bab0766c059308a3ad3097b79a79e3
description: Salesforce Scheduler is an add-on based product. It requires a base license, such as Sales Cloud, Service Cloud, Lightning CRM, or Platform Starter, to operate. If you’re looking for a cost-effective alternative to these base licenses, try the Platform Starter license, a license with limited capabilities. Assign the Lightning Platform Starter license and the Salesforce Scheduler add-on to users, such as sales associates and healthcare providers, who don’t schedule their own appointments. Users, such as customer service representatives, community users, or guest users, can create service appointments for these service resources.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Cost-Effective Alternative for Creating Service Resources

Salesforce Scheduler is an add-on based product. It requires a base license, such as Sales Cloud, Service Cloud, Lightning CRM, or Platform Starter, to operate. If you’re looking for a cost-effective alternative to these base licenses, try the Platform Starter license, a license with limited capabilities. Assign the Lightning Platform Starter license and the Salesforce Scheduler add-on to users, such as sales associates and healthcare providers, who don’t schedule their own appointments. Users, such as customer service representatives, community users, or guest users, can create service appointments for these service resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Capabilities of Salesforce Scheduler with the Lightning Platform Starter License

Services resources with the Salesforce Scheduler add-on and the Lightning Platform Starter license can:

- View Salesforce Calendar events.
- View and update details of their own appointments. For example, they can change the status of their appointments to Completed.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)
    
    Important Users with the platform starter license can’t create service appointments.
- Cancel their own appointments.
- Create and update their own operating hours.
- Create and update their own shifts.
- Manage their own absences.

The Salesforce Scheduler add-on with a Platform Starter license provides access to these entities:

- Operating Hours
- Shifts
- Engagement Channel Types
- Service Appointments
- Service Territory
- Work Type Group
- Work Type
- Appointment Topic Timeslot
- Service Resources:
    - Resource Absence
    - Service Territory Member

To make Salesforce Calendar events visible to service resources, set the value of the Calendar picklist to Default On. For more information, see [View and Edit Tab Settings in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&type=5&language=en_US) and [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&type=5&language=en_US).

To provide access to other capabilities, create permission sets with the necessary user permissions and assign them to service resources.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16597e129">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16597e132">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d16597e129 ">
              <ul>
                <li>To view and update details of their own appointments:</li>

                <li>To cancel their own appointments:</li>

              </ul>
            </td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16597e132 ">
              <ul>
                <li>Read and edit on service appointment</li>

                <li>Read on appointment topic time slot, service resource, service territory, operating
                  hour, work type, and work type group</li>

                <li>If shifts are enabled, read on shift. See <a href="https://help.salesforce.com/s/articleView?id=platform.ls_manage_shifts.htm&amp;release=264.0.0&amp;type=5" title="Shifts enable service resources to set up and update their frequently changing work hours. Service resources can set up shifts for different work hours for the same service territory, set up shifts beyond their service territory’s operating hours, and even set up shifts for more than one service territory.">Manage
                    Shifts in Salesforce Scheduler</a>.</li>

                <li>If engagement channels are enabled, read on engagement channel type. See <a href="https://help.salesforce.com/s/articleView?id=platform.ls_engagement_channels.htm&amp;release=264.0.0&amp;type=5" title="Engagement channel types are mediums, such as Phone, Video, and In Person that service resources use to meet customers. Enable the Schedule Appointments Using Engagement Channels setting so that territory managers and service resources can use the engagement channel types and the channel types' junction objects. Territory managers and service resources can define the availability of resources for the engagement channel types by adding one or more channel types to a shift. Salesforce Scheduler shows service resources and resource time slots based on the channel type that a user selects when creating an appointment.">Engagement Channels</a>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d16597e129 ">To create and update their own operating hours:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16597e132 ">
              <ul>
                <li>Read and edit on service resource and service territory member</li>

                <li>Read on service territory and operating hour</li>

                <li>Read on appointment topic time slot, work type, and work type group</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d16597e129 ">To manage their own absences:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16597e132 ">Read, create, edit, and delete on service appointment and service resource</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d16597e129 ">To view, create, and update their own shift records:</td>

            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16597e132 ">
              <ul>
                <li>Read, create, and edit on shift</li>

                <li>Read on service territory and service resource</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

For information on how to create and assign permission sets, see [Configure Who Can Be a Service Resource](https://help.salesforce.com/s/articleView?id=platform.ls_manage_perms.htm&release=264.0.0&type=5 "Service resources are individual users in your org who can attend appointments with clients. Before you can create service resources, create or identify users who you want to be available as service resources. Then, assign them the Salesforce Scheduler permission set license via a permission set to make them available for appointments.").

Always add the service resource’s profile to the community’s member list. For more information, see [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US).

## Limitations of Salesforce Scheduler with the Lightning Platform License

Service resources with the Salesforce Scheduler add-on and the Lightning Platform Starter license can’t:

- Create service appointments.
- View the lead details added by a guest user (Prospect) by using guest flows.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Users with the Employee Community license can’t create service appointments.
- View opportunities.
- View service appointments for leads and opportunities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note The Platform Starter license provides limited capabilities. For example, it doesn’t support Einstein Activity Capture. For more information about the Platform Starter license, see [Lightning Platform Pricing](https://www.salesforce.com/in/editions-pricing/platform/) and [Lightning Platform Starter and Lightning Platform Plus Details](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities_lightning_platform_details.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_important.png)

Important You can't use Salesforce Scheduler add-on with the Employee Productivity licenses.