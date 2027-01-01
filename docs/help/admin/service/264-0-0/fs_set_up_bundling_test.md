---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ce942114430295e58a47b708984147823c5a074baf6e4b848bc7ae9a773b07a
title: Test Your Appointment Bundling Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_bundling_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62eb0920e2382573d5492427146433f9946e62d6394cc71a828192561018a27c
description: After completing the configuration steps for appointment bundling, test it in Field Service.
products:
  - Field Service
release: "264"
---
# Test Your Appointment Bundling Configuration

After completing the configuration steps for appointment bundling, test it in Field Service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33385e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33385e72 ">To manage bundles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33385e72 ">Field Service Dispatcher</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33385e72 ">To update configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33385e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open Field Service.
2. From the appointment list, select one or two service appointments.
3. From the global actions list, select **Bundle**.
    
    ![Bundle action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundle_action.png)
4. In the Bundle Appointments window, select **Create bundle**, and then select a bundle policy.
    
    ![Bundle Appointments window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundle_window_create.png)
5. Save the bundle.
6. If you get error messages, resolve the configuration issues accordingly.
7. If you get a system error message about your remote site settings:
    1. Copy the URL from the error message.
    2. From Setup, in the Quick Find box, enter Security, and then select **Remote Site Settings**.
    3. Click **New Remote Site**.
    4. Enter a name, for example AppointmentBundling.
    5. For Remote Site URL, enter the URL that you copied from the error message.
    6. Save the remote site.

When a bundle is created:

- Appointment list—The new bundle service appointment appears in the appointment list.
    
    ![Bundle icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundle_icon.png) Indicates that the appointment is a bundle service appointment. When the bundle is scheduled, the icon also appears on the Gantt.
    
    ![Bundle member icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundle_member_icon.png) Indicates that the appointment is a bundle member service appointment.
- Gantt—If all the service appointments in the bundle are scheduled, assigned to the same resource, and on the same day, the bundle is scheduled on the Gantt. If not, the bundle must be scheduled.
- Bundle tab of the bundle service appointment’s details window—If an Appointment Bundle Sort Policy is defined, the service appointments are sorted according to the policy. If an Appointment Bundle Sort Policy isn’t defined, the service appointments are sorted according to their due date in ascending order.
- Service Appointments tab—Shows the bundle information related to each bundle service appointment and bundle member service appointment. This information can’t be edited.
    
    ![Bundle Information on service appointment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundle_sa_details.png)
    
    The Bundle Information fields can’t be selected to display in a list view. See [Appointment Bundling Limitations](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_limitations.htm&type=5&language=en_US).