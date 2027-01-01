---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ef455b3d4c06f1a8b4cd7172d6f77149b19908094d70b075e350d935f12d35e
title: Add Contactless Signature to Your Experience Builder Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_assistant_cs_add_to_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_assistant_cs_add_to_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64178c7b3ec9f40bc8df40d9eb61eb2598b74777a322010d8219174e81a3cb1f
description: To enable Appointment Assistant Contactless Signature, add it to your Experience Builder site.
products:
  - Field Service
release: "264"
---
# Add Contactless Signature to Your Experience Builder Site

To enable Appointment Assistant Contactless Signature, add it to your Experience Builder site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service Guest User license is required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54701e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54701e75 ">To add components to sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54701e75 ">Create and Set Up Experience Sites AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. In the row for your site, click **Builder**.
3. Add the Contactless Signature component.
    1. From Experience Builder, click **Components** ![Components button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_9_settings_button.png).
    2. From Custom Components, locate the Contactless Signature component.
    3. Drag the component onto the site.
        
        ![Contactless Signature component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_cs_component.png)
    4. To open the settings panel, click anywhere in the Contactless Signature component.
        
        ![Contactless Signature component settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_cs_component_settings.png)
    5. A default page title is provided. To use your own text, enter it in the Page Title field.
    6. For Customer Confirmation Text, review the suggested text, and replace it as needed.
4. Enable guest user permissions.
    1. From Experience Builder, click **Settings** ![Settings button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_9_settings_button.png).
    2. Enable public access.
        
        ![Public can access the site setting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_11_public_access.png)
    3. In Guest User Profile, click **<Your Site Name> Profile**.
        
        ![Guest user profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_aa_10_guest_user_profile.png)
    4. Grant read permission.
        
        1. From Profile Detail, click **Edit**.
        2. Under Standard Object Permissions, grant read permission for Document Recipients, Service Appointments, and Work Orders.
        3. Save your changes.
    5. Enable the Apex classes.
        
        1. From Enabled Apex Class Access, click **Edit**.
        2. Add these Apex classes: `FSAA.TouchlessSignEncryptionService` and `FSAA.TouchlessSignServiceReportHandler`.
        3. Save your changes.
    6. Set field-level security.
        
        1. Under Field-Level Security, click **View** next to Document Recipient.
        2. Click **Edit**.
        3. Grant read access to the Status field.
        4. Save your changes.
    7. Grant permission set license assignments.
        
        1. From Profiles, click **View Users**, and then click the user’s name.
        2. From Permission Set License Assignments, click **Edit Assignments**.
        3. Select **Field Service Guest User**.
        4. Save your changes.
    8. Grant permission set assignments.
        
        1. From Permission Set Assignments, click **Edit Assignments**.
        2. Add the Field Service Guest User Permissions permission set.
        3. Save your changes.
5. Publish the site.