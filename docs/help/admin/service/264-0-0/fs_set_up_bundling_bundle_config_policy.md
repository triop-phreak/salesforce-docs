---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf25d32a64057347a0664f80f93b71940e23ecadc1a236dbf29f0c38f8b75c46
title: Create an Appointment Bundle Config
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_bundling_bundle_config_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_bundle_config_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5de27101a6ef53f1a35ec0a230cdcde9968efed76bd846ac735625ffbacbacf0
description: Use the default configuration, or edit it to determine the status behavior when bundling and unbundling service appointments. These configuration settings apply to all your bundles.
products:
  - Field Service
release: "264"
---
# Create an Appointment Bundle Config

Use the default configuration, or edit it to determine the status behavior when bundling and unbundling service appointments. These configuration settings apply to all your bundles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42105e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42105e69 ">To create items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42105e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The bundle config must match the configured Status Transitions. See [Customize the Service Appointment Workflow](https://help.salesforce.com/s/articleView?id=service.pfs_lifecycle.htm&language=en_US).

1. From the App Launcher, open **Appointment Bundle Configs**.
    
    If you don’t see Appointment Bundle Configs in the App Launcher:
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Profiles**.
    2. On the Salesforce admin profile, click **Edit**.
    3. From Profile Detail, click **Edit**.
    4. Under Tab Settings, set the bundle tabs to **Default On**.
        
        ![Tab Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_bundle_tabs.png)
    5. Save your changes and refresh your browser.
2. On the Appointment Bundle Configs page, edit the default bundle configuration.
3. Under General Settings:
    1. Give the bundle a unique name.
    2. Select the statuses in which you can add or remove service appointments from a bundle. If you don’t select any statuses, appointments with any status can be added or removed from a bundle. We recommend selecting at least the **None** and **Scheduled** statuses.
    3. To add travel time between the bundle member service appointments to the bundle’s duration according to their sort order, select **Add travel time to bundle duration**.
        
        Considerations:
        
        - Travel time is added only if the bundle member service appointments include coordinates and the travel speed is set. To make sure the values are set for travel speed unit and default travel speed, open Field Service Settings, select **Scheduling**, and then select **Routing**.
            
            ![Travel speed fields in Field Service Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_bundle_travel.png)
        - The entered default travel speed is used for calculating the travel time between bundle member service appointments, even if travel speed is specified for the service resources assigned to the service appointments.
        - The distance between the service appointments is based on aerial distance.
        - Travel time between the bundle member service appointments is also affected by the service resource’s efficiency. See [Appointment Bundling Limitations](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_limitations.htm&release=264.0.0&type=5 "Review the limitations of Appointment Bundling.").
            
            Example: A service resource is assigned to a bundle that includes two service appointments of two hours each and a travel time between them of one hour. If the service resource doesn’t have a defined efficiency, the duration of the bundle is 2 hr (service appointment A) + 1 hr (travel time) + 2 hr (service appointment B) = 5 hr. If the service resource has a defined efficiency of 0.5, the duration of the bundle is: 1 hr (service appointment A) + 0.5 hr (travel time) + 1 hr (service appointment B) = 2.5 hr.
4. Under Unbundling Settings:
    1. Select the status of a service appointment after it’s removed from a bundle, and select the statuses you don't want to update.
    2. To prevent automatic unbundling, leave the Criteria for Automatic Unbundling field blank. Otherwise, enter the recordset filter criteria.
    3. If you deselect **Delete empty bundle**, select a status from the canceled category in **Empty Bundle Status**. Empty bundles aren’t deleted and receive the status that you selected.
        
        To check if this functionality is supported in your org, in Field Service Settings, go to the Dispatch tab and open Scheduled Jobs. If you’ve selected to mention the assigned user when the service appointment is dispatched, and the bundle service appointment is scheduled, this functionality isn’t supported.
5. Under Status Transition Settings, select which bundle service appointment statuses to add or not propagate.
6. Save your changes.