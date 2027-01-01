---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80e98e622260300dca5576ae7b8ff9060d27862ab236aeaf138c443c74ae1712
title: Assign User Permissions for Work Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_plans_assign_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_plans_assign_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a333606a6dde8ec2def2d1ac8bfeb9997f30d99051020b6d18f5f56a70ed5fb4
description: Give users access to work plans.
products:
  - Field Service
release: "264"
---
# Assign User Permissions for Work Plans

Give users access to work plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- For users who create or manage work plans, assign them Read, Create, Edit, Delete, and View All Records permissions on work plan templates, work step templates, and work plan selection rules.
- For users who work with work plans on desktop or mobile, assign them Read and Update permissions on work plans and work step records.
- To let users run quick actions and flows from work steps, assign them these permissions.
    - For global quick actions, give users the Create permission on related objects and the Update permission on records. For example, to run the action Create New Account, users need the Create permission on the Account object. To modify account records, users need the Update permission for those records.
    - To execute field service mobile flows, users need the Run Flows permission or the Flow User field enabled on the user detail page. To allow users with the standard user profile to create and run flows, give them the Manage Flows permission.
- To let users work with the Manage Work Plan Template Entries window, assign them Read and Edit permissions on the Execution Order field of the Work Plan Template Entry object.
- To view the Work Plans Lightning web component, assign users Read access on the Execution Order, Status, and Status Category fields.

#### See Also

- [Introducing Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
- [Quick Actions](https://help.salesforce.com/articleView?id=platform.actions_overview.htm&type=5&language=en_US)
- [Flows](https://help.salesforce.com/articleView?id=platform.flow.htm&type=5&language=en_US)