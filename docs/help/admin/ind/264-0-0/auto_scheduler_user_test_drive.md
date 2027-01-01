---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f7a847b73263ff5afe8495f276dd9846c0dcef4ea988b842da903a3acde5d00
title: Schedule Test Drives for Your Prospects as an Internal User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_scheduler_user_test_drive.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_scheduler_user_test_drive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df49fbfc9b3d5bcf61fb0217e470ea86740ba3f001345c1c50a13e56a1a352f5
description: As a sales agent or customer service agent for an original equipment manufacturer, you can schedule test drive appointments for prospects such as leads and opportunities. Test drive appointments help you convert potential customers into guaranteed customers with a higher rate of success. You can schedule a test drive appointment using the OmniScript-based guided flow that automatically identifies the test drive work type group associated with the selected dealer’s service territory. You can then select the test drive vehicle, service representative, and time slot based on the prospect’s preferences.
products:
  - Automotive
release: "264"
---
# Schedule Test Drives for Your Prospects as an Internal User

As a sales agent or customer service agent for an original equipment manufacturer, you can schedule test drive appointments for prospects such as leads and opportunities. Test drive appointments help you convert potential customers into guaranteed customers with a higher rate of success. You can schedule a test drive appointment using the OmniScript-based guided flow that automatically identifies the test drive work type group associated with the selected dealer’s service territory. You can then select the test drive vehicle, service representative, and time slot based on the prospect’s preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57010e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57010e63 ">To schedule a test drive:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57010e63 ">Create access on Service Appointment</td>

          </tr>
        </tbody>
      </table>

Make sure the business profile records are linked to active service territory records for all the dealer accounts that provide test drive services. Also, make sure only one active work type group record of category Test Drive is linked to that service territory.

1. From the App Launcher, search for and select **Leads** or **Opportunities** based on your requirement.
2. Open a lead or an opportunity from the list view.
3. Click ![Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_dropdown.png) and click **Schedule Test Drive**.
4. Search for a dealer location by typing in the dealer’s name or the city related to the service territory.
    
    The Name and City fields on a service territory record are used by the flow to find relevant records.
5. Select the dealer location that’s either nearest to the prospect or is their preferred dealership.
6. Click **Next**.
7. Select a vehicle that matches your prospect’s preference.
    
    All asset-type service resources for the dealer’s service territory are displayed.
8. Click **Next**.
9. Select a service representative who assists with the test drive.
    
    All technician-type service resources for the dealer’s service territory are displayed.
10. Click **Next**.
11. Select a date and time when the test drive appointment is scheduled.
    
    The time slots displayed are based on the combined availability of the service representative and the vehicle.
12. Click **Next**.
13. Review the appointment details and enter notes if necessary.
14. To complete the booking, click **Confirm**.
    
    If the appointment is scheduled, you see a confirmation message on the next screen.

Go to the Test Drive Appointments related list on a Vehicle record or the Service Appointments page to view the list of scheduled appointments.