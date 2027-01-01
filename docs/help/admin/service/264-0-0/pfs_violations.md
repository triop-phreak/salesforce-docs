---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c58cdb080b232eb0fdeb0540ff8952bc1c530df3e1000b5c621d4bf6212e50f
title: Check Rule Violations on the Field Service Gantt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_violations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_violations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b8b216d04adcc2131d036be18c98cc101f246fcb480f5c7e0a1ab2d8a4b545e
description: Rule violations occur when a service appointment doesn’t follow predefined scheduling rules. Examples of rule violations include travel time conflicts and appointments that aren’t scheduled between their Earliest Start Permitted and Due Date.
products:
  - Field Service
release: "264"
---
# Check Rule Violations on the Field Service Gantt

Rule violations occur when a service appointment doesn’t follow predefined scheduling rules. Examples of rule violations include travel time conflicts and appointments that aren’t scheduled between their Earliest Start Permitted and Due Date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23216e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23216e70 ">To enable dispatchers to check rules manually:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23216e70 ">
            <p>Custom permission sets:</p>
            <ul>
              <li>Field Service Dispatcher Permissions</li>
              <li>Field Service Dispatcher License</li>
            </ul>
            <p>Custom permissions:</p>
            <ul>
              <li>Enable Check Rules - All Services</li>
              <li>Gantt and List - Enable Check Rules</li>
              <li>Gantt and List - Enable Bulk Check Rule</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Right-click one or more appointments on the Gantt chart or list and click **Check Rules** to manually check rule violations for selected service appointments. To manually check rules on demand for all loaded services on the Gantt, click **Check Rules** next to the scheduling policy.

The scheduling policy selected at the top of the appointment list controls which rules are applied. If a rule violation occurs, the service appointment appears on the Gantt with a yellow triangle. Hover over the appointment to view its details and violated rules.

![To learn more about rule violations, hover over the Gantt appointment with the yellow triangle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_gantt_rules_violation.png)

When optimizing your team’s or a service resource’s schedule, appointments with rule violations remain pinned. With Enhanced Scheduling and Optimization, the optimization engine tries to fix rule violations to improve the schedule by rescheduling or unscheduling rule violating appointments. To keep these appointments scheduled as is on the Gantt, the service appointments must first be pinned or in a pinned status.

Use the Check Rules feature to bulk-validate service appointments on the Gantt against your scheduling policy work rules and display rule violations. This feature is applicable only if your Rule Validation Frequency field in Field Service Settings isn’t set to Always. Always is the default setting for Salesforce orgs created before Summer ’21, where rules are checked for violations on all scheduled services after every operation.

When you click the Check Rules button next to the scheduling policy, the system validates up to 6,000 service appointments on the Gantt against your work rules and checks for violations. If you receive a notification that not all appointments were validated against your policy rules, try to load fewer service appointments by shortening the horizon or viewing fewer service territories. Then perform the check again to ensure all appointments are validated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note When a bulk check rules operation is run, the service appointment records on the Classic Dispatch Console Gantt are checked for rule violations in batches. Each batch size can be up to 200 service appointments. However, if a batch has more than 40 assigned resources or spans over more than seven days, it’s split into multiple batches. The more fragmented the service appointments are over time and resources, the more batches are needed. For example, 80 service resources each with one assigned appointment on the same date results in two batches. A single resource with 12 service appointments each scheduled on the first day of each month results in 12 batches, each with a single service resource. The system processes up to 30 batches of service appointments during each check rules operation. The maximum number of appointments that can be validated against work rules in one check rules operation is calculated as 200 records per batch × 30 batches = 6,000 records. However, if fewer service appointments are found for the first 40 resources across the first 7 days of the Gantt horizon (for example, 100), that number is used for the batches. This option results in fewer records processed (100 records per batch × 30 batches = 3,000 records).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Too many work rules in a scheduling policy can result in an Apex CPU timeout when checking rules for a large number of service appointments. If you experience a timeout when checking rules, try removing some work rules, or check rules for fewer service appointments.

When automatic scheduling is used—with the Schedule or Candidates action—rule violations don’t occur. Field Service automatically formulates schedules that don’t violate rules, so rule violations occur only as a result of manual scheduling.

#### See Also

- [Set Custom Permissions for Field Service](https://help.salesforce.com/articleView?id=service.pfs_custom_permissions.htm&type=5&language=en_US)
- [Manage Rule Validation Checks](https://help.salesforce.com/s/articleView?id=service.pfs_manage_rule_validations.htm&release=264.0.0&type=5 "Set how often rules are checked for violations, and what triggers automatic rule validation checks.")