---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c45ec5ef6136be5d6b5ffb84c33c21ecdd10b6585f7893d8679e9ef727f6df8
title: Create Appointment Bundle Aggregation Duration Downscales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_set_up_bundling_aggregation_downscale_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_aggregation_downscale_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4db4461338ad41abe8e2771287231d68f4ef3cbcd5126a8262531313df4d6def
description: Account for one-time tasks that are part of a bundle by downscaling the duration of the bundle member service appointments. You can create multiple aggregation duration downscales.
products:
  - Field Service
release: "264"
---
# Create Appointment Bundle Aggregation Duration Downscales

Account for one-time tasks that are part of a bundle by downscaling the duration of the bundle member service appointments. You can create multiple aggregation duration downscales.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165464e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e72 ">To create items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. If your service appointments have custom fields, make sure to give the fields read and edit access. See [Appointment Bundling Limitations](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_limitations.htm&release=264.0.0&type=5 "Review the limitations of Appointment Bundling.").
2. Open an appointment bundle aggregation policy that has Aggregation Action defined as Set downscaled duration.
3. In the Appointment Bundle Aggregation Policy, go to the Related tab.
4. In the Appointment Bundle Aggregation Duration Downscales panel, click **New**.
5. Give the policy a unique name.
6. For From Bundle Member Number, enter the first bundle member’s number that the downscale applies to.
7. For To Bundle Member Number, enter the last bundle member’s number that the downscale applies to. To always downscale to the last bundle member, leave this field empty.
8. Enter the percentage of reduction.
9. For Max Reduction, enter the maximum reduction for a bundle member service appointment, in minutes.
10. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example

A printer maintenance company must fix multiple printers in the same office building. For the first service appointment, the mobile worker needs time for parking, passing the building’s security clearance, organizing the tools, and then fixing the printer. But when the mobile worker gets to the second service appointment, they can go straight to fixing the printer. In this scenario, to get a better estimate of the bundle’s duration, configure the downscaling to start from the second bundle member.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you define aggregation duration downscales where the service appointments overlap and include Max Reduction values, it can lead to inaccurate results. See [Appointment Bundling Limitations](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_limitations.htm&release=264.0.0&type=5 "Review the limitations of Appointment Bundling.").