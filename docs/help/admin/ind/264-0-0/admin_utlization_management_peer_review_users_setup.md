---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8140de2f0f7d538f7b6d51d4f164d48e509cfa9e37653a2f09e66ddc1fff4ff8
title: Make Users Available for Peer-to-Peer Appointment Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utlization_management_peer_review_users_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_peer_review_users_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4c764b58ba53dbbc5a166f43b4e80e9bbd839fda82b89e817e3b1baca4756f3
description: Enable your medical directors and nurses to handle peer-to-peer reviews by setting up operating hours, skills, office locations, and appointment duration for the peer-to-peer review meetings.
products:
  - Health
release: "264"
---
# Make Users Available for Peer-to-Peer Appointment Scheduling

Enable your medical directors and nurses to handle peer-to-peer reviews by setting up operating hours, skills, office locations, and appointment duration for the peer-to-peer review meetings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the
                Lightning Scheduler Add-On license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157979e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157979e66 ">To make users available for appointments</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157979e66 ">Health Cloud Foundation permission set and Lightning Scheduler Add-On license</td>

          </tr>
        </tbody>
      </table>

1. Configure skills and areas of specialization of medical directors.
    1. From Setup, enter Skills in the Quick Find box, then select **Skills** under Salesforce Scheduler.
    2. Create skill records for each medical director skill. For example, Cardiology.
2. Configure operating hours for each medical director.
    1. From the App Launcher, find and select **Operating Hours**.
    2. Create operating hour records and select the required time zone.
    3. In the Set Service Appointment Windows section, add a row for each working day of the week and set the start and end time.
3. Configure work type to define the appointment duration of peer-to-peer review meetings.
    1. From the App Launcher, find and select **Work Types**.
    2. Create a work type called Peer to Peer Review.
    3. Set the required duration of the peer-to-peer review meeting. This duration is used to divide appointment slots for the medical director.
4. Configure service territory records to store the information about the office where the medical directors work.
    1. From the App Launcher, find and select **Service Territories**.
    2. Create service territory records for each medical director.
    3. Associate the corresponding operating hour record that you created earlier with this service territory.
    4. Set the service territory as **Active**.
    5. Go to the Related tab of the record, and add the Peer to Peer Review work type that you created earlier.
5. Configure service resource records to store information about medical directors and nurses, and to associate them with service territories.
    1. From the App Launcher, find and select **Service Resources**.
    2. Create service resource records for each medical director and nurse.
    3. Associate the user record that you created earlier for the medical director or nurse with the service resource.
    4. Set the service resource as **Active** and select the required resource type.
    5. For each service resource that you created for medical directors, go to the Related tab, and add the corresponding service territory and skill that you created earlier.
        
        Make sure the territory type of the service territory is set to Primary.