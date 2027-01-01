---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6844646fc9dbbe16c53e80593d128778631bca8e4db81bcda34ed45f3c13d77
title: Add Permissions for Service Appointment Bundling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_bundling_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ea98c02161b3e6df2ae9b70dfff2a36ec690f51063da777492940e650bf9d26
description: Add the permissions for service appointment bundling.
products:
  - Field Service
release: "264"
---
# Add Permissions for Service Appointment Bundling

Add the permissions for service appointment bundling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43730e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43730e72 ">To add permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43730e72 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Without these permissions, appointment bundling isn’t available.

1. From the App Launcher, find and select **Field Service Settings**.
2. From Getting Started, click **Permission Sets**.
3. Add these permissions.
    
    - Field Service Admin: Required for configuring the appointment bundling settings.
        
        ![Field Service Admin permission set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_bundle_permission_admin.png)
    - Field Service Integration: Required for accessing the Hyperforce appointment bundling services.
        
        ![Field Service Integration permission set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_bundle_permission_integration.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note If the Field Service Integration card doesn’t appear, contact Salesforce Customer Support.
4. If your org has processes that use create, update, and delete actions for the Work Orders, Service Appointments, or Skills objects, enable object permissions.
    1. From Setup, in the Quick Find box, enter Users, and then select **Permission Sets**.
    2. Click **Field Service Integration**.
    3. Under Apps, click **Object Settings**.
    4. Click the required object.
    5. Click **Edit**.
    6. Enable these permissions.
        
        ![Field Service Integration object settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_bundle_object_permissions.png)
    7. Save your changes.
    8. Repeat this procedure for the remaining objects.
5. If you use Experience Builder sites, add the appointment bundling custom permissions also to the Field Service Community Dispatcher permission set. Experience Site users don’t have the Bundle Policy field in the service appointment’s Bundle tab. See [Appointment Bundling Limitations](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_limitations.htm&release=264.0.0&type=5 "Review the limitations of Appointment Bundling.").