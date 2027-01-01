---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6418315533c5e82e755111910d1316b441f2e0e623ea3c48f62b6aa005c9b7b3
title: Create Shifts from a Pattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_shifts_create_from_pattern.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_shifts_create_from_pattern.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 397e8d799574b77ffdafaf7643a6845ef1fc88454433ea40383106d83cf7cac7
description: In Field Service, create a set of shifts from a predefined pattern of shift templates. Assign a service territory and resource to quickly prepare the schedule.
products:
  - Field Service
release: "264"
---
# Create Shifts from a Pattern

In Field Service, create a set of shifts from a predefined pattern of shift templates. Assign a service territory and resource to quickly prepare the schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99869e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99869e72 ">To view, create, and update shifts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99869e72 ">View, create, and edit on Shifts, Job Profiles, Service Territories, Service
              Resources, Service Territory Memberships</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, click **Shifts**.
2. Click **New from Pattern**.
3. Select the shift pattern.
4. Select a start date.
5. Do one of the following:
    1. To end the pattern on a specific date, choose **On a date**.
    2. To repeat the pattern, choose **After a number of occurrences** and enter the number of times to repeat it.
        
        ![New shifts from pattern screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_shift_patterns.png)
6. Optionally, select a service territory. If you select a territory, you can also assign a service resource.
7. Click **Create Shifts**.

#### See Also

- [Build Repeating Shift Patterns](https://help.salesforce.com/s/articleView?id=service.fs_shift_patterns.htm&release=264.0.0&type=5 "Save time creating shifts by defining commonly used patterns of shifts in Field Service. Create templates that define the start time and job profile. Then build a pattern that lists the shift templates to use each day.")
- [Field Service Guidelines for Shift Availability](https://help.salesforce.com/s/articleView?id=service.fs_shifts_guidelines.htm&release=264.0.0&type=5 "Learn how to define valid shifts and show when your workers are available for shift work. Shifts can work alone or alongside operating hours and service territory memberships to define workforce availability. Designate shifts to show availability for specific types of work or tasks, or for specific territories. For example, you can designate an on-call shift for emergency appointments only.")