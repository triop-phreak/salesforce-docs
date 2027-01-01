---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdf01b19268c1e918bc42e9eb6635816fa51bd5f5ab2946d983379b7ff5905d3
title: View or Modify a Field Service Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_bundling_modify.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_bundling_modify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1d57a089636912b9542c1ada7c87dfc1ed5fe979797f86829e4cec02084fb05
description: To view, remove, or modify appointments that are members of a bundle appointment, access the details of a bundle from the appointment list in the Field Service Classic Dispatch Console.
products:
  - Field Service
release: "264"
---
# View or Modify a Field Service Bundle

To view, remove, or modify appointments that are members of a bundle appointment, access the details of a bundle from the appointment list in the Field Service Classic Dispatch Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161704e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161704e72 ">To manage bundles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161704e72 ">Field Service Dispatcher</td>

          </tr>
        </tbody>
      </table>

1. To go to the Field Service Classic Dispatch Console, click the **Field Service** tab.
2. To identify bundle appointments on the Gantt, look for a package icon near the appointment in the appointment list or on resource schedules.
3. From the appointment list or the Gantt, select a service appointment, and click **Edit**.
4. Open the **BUNDLE** tab.
    
    If this service appointment is a bundle appointment, the BUNDLE tab lists all the bundle member service appointments.
    
    ![Bundle tab for a bundle service appointment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundling_bundle_tab.png)
    
    If this service appointment is a bundle member, the BUNDLE tab shows the details of the bundle service appointment and lists the additional bundle member service appointments.
    
    ![Bundle tab for a bundle member service appointment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundling_bundle_tab_bundle_member.png)
5. To change the details, click **Edit**.
    
    You can only schedule a bundle service appointment, not a bundle member service appointment. Therefore, in the SERVICE APPOINTMENT tab of a bundle member service appointment, you can’t edit the start and end times or change the status to Scheduled.
6. To remove a bundle member, click **Remove**, or select multiple bundle members and click **Remove Members**.
    
    If the bundle is pinned, you can’t remove bundle members.

If you need to change bundle member service appointments, we recommend that you unbundle the Bundle appointment, edit the service appointments that were bundle members, and then rebundle the appointments. Bundling again allows backend logic and calculations to rerun so that the Bundle appointment is created with the correct duration and skill requirements, defined by appointment bundle aggregations.

Bundle members in the Canceled status and bundle members that are part of a complex work chain are automatically removed from the bundle. If you want the status of the removed bundle members to remain Canceled, in the Appointment Bundle Config, take both of these actions:

- Bundle Statuses to Propagate—If the list is empty, leave it empty. If statuses are already in the list, add the Canceled status.
- Bundle Member Statuses not to be Propagated—Add the Canceled status to the list.

#### See Also

- [Create an Appointment Bundle Config](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_bundle_config_policy.htm&release=264.0.0&type=5 "Use the default configuration, or edit it to determine the status behavior when bundling and unbundling service appointments. These configuration settings apply to all your bundles.")