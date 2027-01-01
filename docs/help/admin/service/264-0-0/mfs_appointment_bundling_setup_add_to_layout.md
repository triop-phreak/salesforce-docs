---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7b156a38dcb2e73247f36eafb47f4aa7de5fdfac5a7f38899a4e2e84df70953
title: Add the Appointment Bundling Related List to Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_appointment_bundling_setup_add_to_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_appointment_bundling_setup_add_to_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a419f3906dad7dd39995d6e3079449b221b0f903515a7ec4a5013bb11dc87a5a
description: In new Salesforce orgs, the Bundle Member Service Appointments related list appears in the service appointment’s Related tab. In existing orgs, you add the Bundle Member Service Appointments related list and its properties to the service appointment layout.
products:
  - Field Service
release: "264"
---
# Add the Appointment Bundling Related List to Service Appointments

In new Salesforce orgs, the Bundle Member Service Appointments related list appears in the service appointment’s Related tab. In existing orgs, you add the Bundle Member Service Appointments related list and its properties to the service appointment layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44051e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44051e78 ">To customize layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44051e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open the **Object Manager**.
2. Search for and open the **Service Appointment** object.
3. Click **Page Layouts**.
4. Open the relevant layout.
5. Click **Related Lists**.
6. Drag **Bundle Member Service Appointments** into the Related Lists.
    
    ![Bundle Member Service Appointments related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundle_related_list.png)
7. To configure the properties of the related list, click ![Settings button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundle_related_list_settings.png).
    
    ![Related List Properties window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundle_related_list_properties.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The Sort By option isn’t currently supported.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note In the Field Service mobile app, a maximum of three fields from this related list is displayed for each bundled service appointment card, and the address field is always shown.
8. Save your changes.
9. To see the Bundle Member Service Appointments list, in a bundle service appointment, open the **Related** tab. The appointments appear in the order determined by the Appointment Bundle Sort Policy, if configured.
    
    ![Service Appointment Related lists](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_bundle_sa_related_lists.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note The expanded view of the related list indicates that the appointments are sorted by due date, even if the order is determined by the Appointment Bundle Sort Policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Don’t use the arrow that changes the order of the appointments according to a specific column. The arrow overrides the order determined in the Appointment Bundle Sort Policy.

#### See Also

- [Create an Appointment Bundle Sort Policy](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_sort_policy.htm&release=264.0.0&type=5 "Use the default policy, or create multiple sort policies. For manual bundling, define a policy for sorting the bundle members within a bundle. The sorting is applied when bundling and unbundling service appointments. For automatic bundling, define a policy that determines the order that’s used to examine the bundling candidates.")