---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc170e46d9f72af3600d2f322b419304ef10bdd2b25b7d9d39295d363c9aed62
title: Virtual Care Self Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_virtual_care_self_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_self_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4004fba98f8340a66903985b9d9e9e534201761b9fe207b4d80313b7957bbf10
description: Make Video Visits even more convenient for patients by creating an Experience Cloud site with self-scheduling. Provide an intuitive video platform, automated appointment notifications, and easy access links for authenticated and guest users.
products:
  - Health
release: "264"
---
# Virtual Care Self Service

Make Video Visits even more convenient for patients by creating an Experience Cloud site with self-scheduling. Provide an intuitive video platform, automated appointment notifications, and easy access links for authenticated and guest users.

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
              Customer Community or Customer Community Plus user license</p>
          </td>

        </tr>
      </tbody>
    </table>

Virtual Care Self-Service brings Provider Search, Intelligent Appointment Management, Salesforce Scheduler, and Video Visits features together with the power of Omnistudio and Digital Experiences to create an interactive interface for patients.

1. **[Verify Video Visit Self-Service Licenses and Permissions for Admins](https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_admin_video_visit_self_service_licenses_and_permissions_for_setup.htm&release=264.0.0&type=5)**  
    Video Visit Self-Service requires that admins are assigned Omnistudio and Health Cloud Community or Health Cloud Community Plus licenses and specific Health Cloud and Patient Appointment Scheduling permissions.
2. **[Get Your Org Ready for Video Visit Self-Service](https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_get_your_org_ready_for_video_visit_self_service.htm&release=264.0.0&type=5)**  
    Video Visits Self-Service uses Omnistudio, Provider Search, Intelligent Appointment Management, Salesforce Scheduler, and Video Visits. Verify that all of these features are enabled and configured.
3. **[Connect Appointment Reasons to Engagement Channel Types](https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_connect_appointment_reasons_to_engagement_channel_types.htm&release=264.0.0&type=5)**  
    Create engagement channels, such as in-person, video, and phone, that service resources can add to their shifts and work types. For self-service video appointment scheduling it’s necessary to create Engagement Channel Type records in addition to adding video to the Service Appointment default appointment.
4. **[Set Up an Experience Site for Self-Service Video Visits](https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_set_up_an_experience_site_for_self_service_video_visits.htm&release=264.0.0&type=5)**  
    Create an Experience Cloud site with self-service appointment and video visit capabilities so that your customers can self-schedule their video appointments.
5. **[Give Video Self-Service Users Access to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_give_video_self_service_users_access_to_your_experience_cloud_site.htm&release=264.0.0&type=5)**  
    Give Video Visits self-service users the necessary profile, permission sets, and object access to schedule video appointments themselves.
6. **[Set Up an Email Appointment Link for Authenticated Users](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_link_authenticated.htm&release=264.0.0&type=5)**  
    Let your patients know with an automated email that their appointment is confirmed. Provide a convenient button in the email to access your Experience Cloud site.
7. **[Set Up an Email Appointment Link for Guest Users](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_link_guest.htm&release=264.0.0&type=5)**  
    Confirm a guest user’s appointment with an automated email that includes a button to access your Experience Cloud site where they can access their video visit.
8. **[Check Patient Location for Appointments](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_check_patient_location_for_provider_jurisdiction.htm&release=264.0.0&type=5)**  
    Create custom fields and edit an Omniscript to check that a patient’s location at the time of a virtual appointment matches with a care provider license jurisdiction.