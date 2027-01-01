---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f39b364fc456a9852b39e26659de1e5262ad5aea78ae49e60e32c897a7768fed
title: Assign Record Types for Appointments and Portals to Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_security_record_types_appts_portals.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_record_types_appts_portals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b96b831548c0a8f181f7b1194f85714d62ad8e695f7c902cb13b23cf358206c1
description: Assign record types to support staff and student profiles for using appointments and portals in Student Success Hub orgs.
products:
  - Nonprofit
  - Education
release: "264"
---
# Assign Record Types for Appointments and Portals to Profiles

Assign record types to support staff and student profiles for using appointments and portals in Student Success Hub orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note Requires a Customer Community Plus or Customer Community Plus Login license, such as through Experience Cloud for Learner Success.

- **[Assign the Support Queue Case Record Type to Profiles](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_record_types_appts_portals.htm&release=264.0.0&type=5)**  
    Assign the Support Queue Case record type to the profiles of users who will create queuing cases, such as support or front-desk staff who will check students into a queue. You don't need to assign this record type to profiles of users who will only edit queuing cases. However, do also assign it to the System Administrator profile.
- **[Assign Event Record Types to Profiles](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_security_record_types_appts_portals.htm&release=264.0.0&type=5)**  
    Event record types distinguish between Events (times) that support staff have designated as available for support appointments, Events (representing Appointment object records) that have actually been scheduled with students, and Events that are unrelated to support appointments.

## Assign the Support Queue Case Record Type to Profiles

Assign the Support Queue Case record type to the profiles of users who will create queuing cases, such as support or front-desk staff who will check students into a queue. You don't need to assign this record type to profiles of users who will only edit queuing cases. However, do also assign it to the System Administrator profile.

Student Success Hub assigns the Support Queue Case record type to the support staff and System Administrator profiles that it installs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note The Support Queue Case record type is provided by default with Student Success Hub. If you need to create the record type manually, see [Set Up Queue Management](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_queue.htm&release=264.0.0&type=5 "Complete these tasks to get queue management up and running in your Student Success Hub org.") for instructions.

1. From Setup, search for and then select **Profiles**.
2. Click the profile for the users responsible for creating queuing cases. For example, click your support staff profile.
3. Click **Object Settings**, click the **Cases** object, and click **Edit**.
4. Select **Assigned Record Types** for the Support Queue record type.
    
    For support staff who create queuing cases, it's a good idea to also set the Default Record Type to Support Queue.
5. If appropriate for the profile, select **Default Record Type** for the Support Queue record type.
6. Save your changes, and repeat for the System Administrator profile.

## Assign Event Record Types to Profiles

Event record types distinguish between Events (times) that support staff have designated as available for support appointments, Events (representing Appointment object records) that have actually been scheduled with students, and Events that are unrelated to support appointments.

After you've [set up these Event record types](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_appt_schedule_org.htm&release=264.0.0&type=5 "Set up your org's appointment scheduling settings so that support staff can individually manage their own availability."), verify their settings for the support staff, System Administrator, and student profiles.

Student Support Hub assigns the Event record types to the support staff, System Administrator, and student profiles that it installs.

1. From Setup, search for and then select **Profiles**.
2. Click your support staff profile.
3. Click **Object Settings**, click the **Events** object, and click **Edit**.
4. Assign the Support Event, Support Time, and Non-Support Event record types as shown in the table.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
                <col style="width:25%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17690e214">
                    <p style="margin-bottom:0;">Record Types</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17690e217">
                    <p style="margin-bottom:0;">Page Layout Assignment</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d17690e220">
                    <p style="margin-bottom:0;">Assigned Record Types</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d17690e223">
                    <p style="margin-bottom:0;">Default Record Type</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d17690e214 ">
                    <p style="margin-bottom:0;">Support Event</p>
                  </td>
                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d17690e217 ">
                    <p style="margin-bottom:0;">Support Event Layout</p>
                  </td>
                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17690e220 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>
                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17690e223 "> </td>
                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d17690e214 ">
                    <p style="margin-bottom:0;">Support Time</p>
                  </td>
                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d17690e217 ">
                    <p style="margin-bottom:0;">Support Time Layout</p>
                  </td>
                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17690e220 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>
                  <td data-label="Default Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17690e223 ">&nbsp;</td>
                </tr>
                <tr class="">
                  <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d17690e214 ">
                    <p style="margin-bottom:0;">Non-Support Event</p>
                  </td>
                  <td data-label="Page Layout Assignment" class="slds-cell-wrap" style="vertical-align:top;" headers="d17690e217 ">
                    <p style="margin-bottom:0;">Event Layout</p>
                  </td>
                  <td data-label="Assigned Record Types" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17690e220 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>
                  <td data-label="Default Record Type" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d17690e223 ">
                    <p style="margin-bottom:0;">√</p>
                  </td>
                </tr>
              </tbody>
            </table>
5. Save your changes.
6. Repeat for the System Administrator and student profiles, assigning record types for each as follows:
    
    - System Administrator profile: Support Event, Support Time, and Non-Support Event (default)
    - Student profile: Support Event (default)