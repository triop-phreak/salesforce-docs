---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b84f5fc5578b2f07a6d3a1623331cba6a6f9a2002be01c536c316b49655407ac
title: Unbundle a Field Service Appointment Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_bundling_unbundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_bundling_unbundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed0222eed4f5df56f6b75beb85a9c6c190c72a182fa8411d0ea3d563d66817bb
description: After bundling appointments together, you can unbundle the appointments so that each appointment can be scheduled separately.
products:
  - Field Service
release: "264"
---
# Unbundle a Field Service Appointment Bundle

After bundling appointments together, you can unbundle the appointments so that each appointment can be scheduled separately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12320e76">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12320e76 ">To manage bundles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12320e76 ">Field Service Dispatcher</td>

            </tr>
          </tbody>
        </table>

1. To go to the Field Service Classic Dispatch Console, click the **Field Service** tab.
2. In the appointment list or on the Gantt, select one or more bundle service appointments.
3. From the global actions, select **Unbundle**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

When a bundle appointment is scheduled or dispatched to a service resource, you don't need to, and we don’t recommend that you unbundle the appointment for the service resource to see or update status details or other information for each bundle member appointment. Instead, the service resource can manage bundled service appointments on the Field Service Mobile App.

When you unbundle a bundle, all bundle member service appointments become regular service appointments and can be scheduled individually.

You can’t unbundle pinned bundles. To unbundle a pinned bundle, first unpin it.

## Results of Unbundling a Bundle

When you unbundle a bundle, pay attention to the following behavior.

- The bundle service appointment is deleted.
- The bundle members appear as individual service appointments in the appointment list.
- If the bundle is scheduled, the bundle members remain on the Gantt as individual service appointments.
- If the bundle is scheduled and an appointment bundle sort policy of type Sort Within a Bundle is defined, the service appointments are scheduled according to the policy. If a policy of this type isn’t defined, the service appointments are scheduled according to their due date in ascending order.
- If the bundle is scheduled, and an appointment bundle aggregation duration downscale policy is defined, each service appointment in the bundle gets its slot on the Gantt according to the following formula: (original bundle member duration ÷ original total duration of all the bundle members) × duration of the bundle after the downscale.
    
    For example:
    
    1. Three 60-minute service appointments were bundled.
    2. According to the appointment aggregation duration downscale policy used in the bundle policy chosen when you bundled the appointments, the duration of the bundle members from the second bundle member was reduced by 10% to 54 minutes each. We now have a bundle with a duration of 168 minutes. The downscaled duration is visible only in the bundle’s duration, not in the bundle members’ duration.
    3. The bundle was scheduled.
    4. The bundle was unbundled.
    5. The three service appointments remain on the Gantt at the scheduled time with 56 minutes each according to this calculation: (60÷180) × 168 = 56.