---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48080968e6699d79b254f8be433545556d6d9b1fe71bdb8e93d7409902932dc5
title: Add Users to a Multi-Participant Call
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care_add_users_to_a_multi_participant_call.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_add_users_to_a_multi_participant_call.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b190c0a34cdf7e2b73e153cda27a89eadaf4bdc4abb8e33fbaa6f740065b340
description: Coordinate patient care among providers or discuss care with a patient’s family members by allowing up to eight participants into a Virtual Call. To include Salesforce users, simply add them to service appointments. To add guest users, share the emailed meeting link.
products:
  - Health
release: "264"
---
# Add Users to a Multi-Participant Call

Coordinate patient care among providers or discuss care with a patient’s family members by allowing up to eight participants into a Virtual Call. To include Salesforce users, simply add them to service appointments. To add guest users, share the emailed meeting link.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102482e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102482e66 ">To add users to appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102482e66 ">Health Cloud Appointment Management permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102482e66 ">To attend a video appointment as a moderator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102482e66 ">Health Cloud Video Calls permission set</td>

          </tr>
        </tbody>
      </table>

1. To add Salesforce users to a Virtual Call:
    1. In App Launcher, find and select **Service Appointment**.
    2. In the list view, select the service appointment record.
    3. Click the Related tab.
    4. In the Assigned Resources related list, click **New**.
    5. In the Service Resource field, add the user that you’d like to include.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The appointment shows in the user’s My Appointments utility bar component. If additional notification is needed to let users know they’ve been added to an appointment, set up an automation such as a Chatter notification or email alert.
    6. **Save** your work.
    7. Repeat these steps to add more users to the appointment.
2. To add guest users to a Virtual Call, ask the patient to forward the appointment confirmation email to guests they want to invite. Multiple guest users can access the Virtual Care appointment using the same link.

#### See Also

- [_Salesforce Help_: Add the Video Call Component to the App Utility Bar](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_add_video_call_component_to_app_utility_bar.htm&release=264.0.0&type=5 "Make it easy for your users to join a video call by adding the video call component to the Salesforce utility bar.")