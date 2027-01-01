---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f168fad4ad10a91ef9ca9162a94e0ee7c1c3fc454f6950e99dccfc405be189cb
title: Validate Briefcase Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/briefcase_builder_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dae8a67044838f5b52b9bbac51dfdbb24aba16a9506377776e5009896916019
description: Check the Run As User option on a briefcase to review how many records it generates so you can validate filtering criteria and briefcase assignments.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Validate Briefcase Settings

Check the Run As User option on a briefcase to review how many records it generates so you can validate filtering criteria and briefcase assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Check whether a user is receiving records from the objects that you set up in their briefcase.

Scenario 1: Before activating a briefcase, use Run As User to validate the filtering criteria that you selected.

Scenario 2: A field technician can’t see the records offline that contain the next week’s schedule. To troubleshoot the issue, use Run As User to check the number of records in the field technician’s briefcase.

1. From Setup, in the Quick Find box, enter Briefcase Builder, and then select **Briefcase Builder**.
2. Click the briefcase.
3. Click **Run As User**.
4. In the search box, enter the user’s name and then click it.
5. Check whether the user is assigned or not assigned to the briefcase.
6. Review the table that lists information about the filtering criteria and records returned by each object rule.
7. Review the Total Unique Records row, which shows how many unique records are available offline to the user. Other rows in the table show how many records are returned by each object rule, but records can be associated with multiple rules.

Review the value of each column in the Run As User table to identify any briefcase settings that require troubleshooting.

- Records Available to User column: The number of records that match the filtering criteria that the selected user has access to
- Status column: Indicates whether there’s an issue with the briefcase rule

The Status column displays a green checkmark icon when everything is fine and a yellow alert symbol when there’s an issue. The Status column also shows error messages. For example, the column displays an error message when a user isn’t receiving records because they don’t have access to a field used as a filter in the briefcase rule.