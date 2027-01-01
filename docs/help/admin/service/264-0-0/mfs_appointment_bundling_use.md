---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1679a85d9755b3d59d5dcc0f36e477dc2f33ae9b8c90d8099555a1431365fb8
title: Manage Bundled Service Appointments on the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_bundling_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_bundling_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c317e52459ae81c33f5fee9ba27890d9768253f92f8c680c4cde5b761f0f300a
description: You can view and report your progress on one or more bundled service appointments.
products:
  - Field Service
release: "264"
---
# Manage Bundled Service Appointments on the Field Service Mobile App

You can view and report your progress on one or more bundled service appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97201e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97201e78 ">To manage bundles in the Field Service mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97201e78 ">
              <p>Field Service Mobile License</p>
              <p style="margin-bottom:0;">Field Service Recourse Permissions </p>
            </td>

          </tr>
        </tbody>
      </table>

Watch the video to see how grouping short appointments at nearby or same-site locations to create a bundle helps you and your customers.

1. In the Field Service mobile app, tap **Schedule**.
    
    Bundles have the bundle icon ![Bundle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundle_icon.png).
    
    ![Bundled service appointments in the work list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundler_mobile.png)
2. Tap a bundle.
    
    ![Bundled service appointment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundler_mobile_bundle.png)
3. Tap **View Bundled Service Appointments**, or open the APPOINTMENTS tab.
    
    As you go through your day, appointments that move to a status from the Completed category are considered done. At the top of this screen, you can see how many appointments are done. For example, 3 of 10 done.
    
    ![Appointments tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundler_bulk_update.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The fields shown for each bundled service appointment are based on the fields selected in the Bundle Member Service Appointments related list search layout on the Service Appointment object. A maximum of three fields is displayed for each appointment card, and the address field is always shown.
4. Edit a single bundled service appointment to update the status, or update multiple appointments together.
    1. Tap ![Bulk update icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundler_bulk_update_icon.png).
    2. Select the bundled service appointments, and tap **Update Status**.
        
        ![Update Status button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundle_mobile_update_status.png)
    3. Select the new status, and tap **Save**.
        
        ![Choose Status screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundler_bulk_update_select_status.png)