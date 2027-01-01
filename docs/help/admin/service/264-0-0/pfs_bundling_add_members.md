---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbfb182f901c88d2955aac7b6ded58eec8313600baa17148f457b5d745b9206e
title: Add Members to a Field Service Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_bundling_add_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_bundling_add_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f8dc66d83741fc8bac26b96859b807c310ffc24ba77789276927908e0aacb95
description: After bundling appointments together, you can still add appointments as bundle members to a bundle from the Field Service Classic Dispatch Console.
products:
  - Field Service
release: "264"
---
# Add Members to a Field Service Bundle

After bundling appointments together, you can still add appointments as bundle members to a bundle from the Field Service Classic Dispatch Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51056e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51056e72 ">To manage bundles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51056e72 ">Field Service Dispatcher</td>

          </tr>
        </tbody>
      </table>

1. To go to the Field Service Classic Dispatch Console, click the **Field Service** tab.
2. In the appointment list or on the Gantt, select one or more service appointments that you want to add to a bundle.
    
    The service appointments must be on the same day, can’t be part of a complex work chain, and can’t be pinned. See [Appointment Bundling Limitations](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_limitations.htm&release=264.0.0&type=5 "Review the limitations of Appointment Bundling.").
3. From the global actions in the appointment list, select **Bundle**. Or, if you’re selecting appointments on the Gantt, right-click the appointments and select **Bundle**.
4. In the Bundle Appointments window, select **Add to existing bundle** and then select a bundle.
    
    If the selected bundle is pinned, you can’t add bundle members to it.
    
    ![Bundle Appointments window with Add to existing bundle option selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_bundle_add_to_bundle.png)
5. Save the bundle.

If the bundle service appointment and members are already scheduled, adding a bundle member unschedules the bundle. This is because the backend bundling logic needs to consider new variables with the additional members, such as added duration, skill requirements, or other factors. When you reschedule the bundle appointment, the backend logic recalculates the bundle service appointment attributes based on configured bundle policies, aggregation policies, and more.