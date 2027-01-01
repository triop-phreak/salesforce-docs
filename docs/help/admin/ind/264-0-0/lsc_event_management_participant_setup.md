---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30695c080243e32de7909036be8a4892b272dc8d4d1e96a8356802b250b59f9b
title: Event Management Participant Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_participant_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa74785ccfcd2527c347fdc894aa22e4ab954a381b9a6a614f38441a8ff5abca
description: Set up the foundations of event participation by defining managed event types and custom participant types and roles aligned to your organization’s needs. To control which roles are available for each participant type within a specific event type, map the participant type to the participant role.
products:
  - Life Sciences
release: "264"
---
# Event Management Participant Setup

Set up the foundations of event participation by defining managed event types and custom participant types and roles aligned to your organization’s needs. To control which roles are available for each participant type within a specific event type, map the participant type to the participant role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48662e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48662e66 ">To configure event management participant types, roles, and mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48662e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Configure a Managed Event Type

1. From the App Launcher, find and select **Managed Event Types**.
2. Click **New**.
3. Enter a name for the managed event type.
4. Select the template for the event, such as Speaker Meeting.
5. Save your changes.

## Create an Event Management Participant Type

Create Event Management Participant Type records for the following standard types: expert, colleague, attendee, write-in attendee, and non-profiled attendee.

As a prerequisite, create custom picklist values for Event Management Participant Type’s Type field.

1. From the App Launcher, find and select **Event Management Participant Types**.
2. Click **New**.
3. Enter a name for the participant type.
4. Select the standard type that the participant represents in Event Management.
    
    For example, select Expert.
5. For Type, select the category the participant is part of in your organization, such as Key Opinion Leader.
6. Save your changes.

## Create an Event Management Participant Role

Create Event Management Participant Role records for the following standard roles: organizer, coorganizer, coordinator, contributor, approver, attendee, and expert.

As a prerequisite, create custom picklist values for Event Management Participant Role’s Role field.

1. From the App Launcher, find and select **Event Management Participant Roles**.
2. Click **New**.
3. Enter a name for the participant role.
4. Select the standard role that the participant role represents in Event Management.
    
    For example, select Host Speaker.
5. For Role, select the custom role that the participant role represents in your org.
    
    For example, select Event Organizer.
6. Save your changes.

## Create an Event Management Participant Type Role Mapping

1. From the App Launcher, find and select **Event Management Participant Type Role Mappings**.
2. Click **New**.
3. Enter a name for the mapping.
4. Select the managed event type the mapping is for.
5. Select the participant type that’s available for the managed event type.
6. Select the participant role that’s available for the managed event type.
7. Select **Active**.
8. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure you configure the default participant roles in Event Management's org-wide settings (Participant Role Settings) in the Admin Console. Without the Admin Console configurations, the Event Management workflows won’t work as expected.