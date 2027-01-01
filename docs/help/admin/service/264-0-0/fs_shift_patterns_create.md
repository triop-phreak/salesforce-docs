---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 947d17720087283db974dfe3f60e2a8a611398241d15aa5f7e54ffa906a88bef
title: Create Shift Patterns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_shift_patterns_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_shift_patterns_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32bfdd415cce9aa5848ee60f51ec5085a7d3afbcfac2582e7a1f371c667d2b8f
description: Create shift patterns that store commonly used sets of shifts. Your team can use the New from Pattern action to quickly create shifts from templates.
products:
  - Field Service
release: "264"
---
# Create Shift Patterns

Create shift patterns that store commonly used sets of shifts. Your team can use the New from Pattern action to quickly create shifts from templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Shift Scheduling and Workforce Engagement are available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d168651e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168651e82 ">To view, create, and update shift patterns</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168651e82 ">View, create, and edit on Shifts, Shift Patterns, Shift Pattern
              Entries</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Shift Patterns**.
2. Click **New**.
3. Enter a name and description for the pattern.
    
    We recommend that you include key details in the shift pattern name. For example, you can include in the intended start day of a multi-day pattern such as Weekly Regular Hours (Monday).
4. Click **Save**.
5. Switch to the **Related** tab.
6. Find the Shift Pattern Entries related list and add the appropriate shift templates.
7. To add a template, click **New** and then fill out the form fields.
    
    To create multiple shifts per day with the same details, you can add the same template multiple times. You can also add the same template to different days of the week by changing the day position.
    
    ![Shift pattern entries](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_shift_pattern_entries.png)
8. Make sure that the shift templates and the shift pattern are active.

#### See Also

- [Create Shift Templates](https://help.salesforce.com/s/articleView?id=service.fs_shift_templates_create.htm&release=264.0.0&type=5 "Use shift templates to help manage your team’s schedule. Store the details of commonly used shifts such as the duration, start time, and job profile.")