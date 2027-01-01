---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 271d7cf3b6fb1929fadb9128bad8dc3c07839843fcbcef015952183dc1ae0953
title: Schedule an Appointment with Multiple Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_appointments_multi_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_appointments_multi_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fed604134537891923ba0165e396bdfbba9a0669c1f516a71e6f0c15687061a
description: Ensure that all relevant resources are available for patient appointments. Use the Multi-Resource Appointment option on the Appointment Management console to schedule an appointment with two providers or with a single provider and a single asset. Find the common open time slots for selected providers, clinics, rooms, equipment, or other assets. Designate provider attendance as mandatory or optional, and conveniently book all the resources at the same time.
products:
  - Health
release: "264"
---
# Schedule an Appointment with Multiple Resources

Ensure that all relevant resources are available for patient appointments. Use the Multi-Resource Appointment option on the Appointment Management console to schedule an appointment with two providers or with a single provider and a single asset. Find the common open time slots for selected providers, clinics, rooms, equipment, or other assets. Designate provider attendance as mandatory or optional, and conveniently book all the resources at the same time.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170542e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170542e66 ">To schedule appointments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170542e66 ">Health Cloud Appointment Management</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170542e66 ">To use the home page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170542e66 ">
              <p>Omnistudio User permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Omnistudio Admin permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the patient’s account page or a clinical service request page, open the Appointment Management console.
2. If your console shows an appointment list, click **Schedule Appointments**.
3. If your console shows appointment workflows, click **Start Multi-Resource Scheduling**.
4. Select a visit type. Ask your patient about the purpose of the appointment. The patient’s answer helps you choose the correct visit type.
5. Verify the Scheduling Mode is set to Multi-Resource Appointment.
6. Select the patient’s time zone if it's different from your time zone.
7. Enter a facility and add appointment resources, which are either providers, assets, or a provider and an asset.
    
    If a selected provider’s attendance is optional, deselect **Required** on the provider card. The console shows available time slots only for required providers.
    
    By default, you can book up to two required resources per appointment, such as two providers or a provider and an asset such as a room.
8. Select a time.
    
    If you’re scheduling a series of related appointments, click **Next**, and then repeat these steps.
    
    If you switch a provider’s attendance from optional to required, also select a time slot before you click **Next** or **Previous**. If you switch it from required to optional, deselect their time slot. Otherwise the console doesn’t save your change to the Required setting.
9. Review the appointment details.
    
    To add non-bookable assets such as a wheelchair or cane to an appointment, select **Add Assets**. Then look up and select up to five assets.
    
    Add extra details in the **Comments** field.
    
    ![Confirmation screen for a multi-resource appointment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_appointments_multi_resource_new.png)
10. Confirm your changes.