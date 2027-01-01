---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc60fb4cdd4c6cecfd688c7cefe03fc5449c09a485f8cc02f947704275ddfb6f
title: Editions and Permissions for Financial Summary Rollup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fincl_summary_rollup_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fincl_summary_rollup_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6fe1892fb6d351003a7c91841b1e8ae1a053d5db33c0ccd6e32b85a9344f322
description: Review the supported editions and permissions for Financial Summary Rollup.
products:
  - Financial Services
release: "264"
---
# Editions and Permissions for Financial Summary Rollup

Review the supported editions and permissions for Financial Summary Rollup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

## Financial Summary Rollup Permissions

Financial Summary Rollup is included in these permission sets, and Salesforce admins, an integration user, and other users need one of these permission sets:

- Financial Services Cloud Extension
- Financial Services Cloud Foundations
- FSC Sales
- FSC Service
- FSC Sales for European Union Operating Zone
- FSC Service for European Union Operating Zone
- Financial Service Cloud EUOZ

## Other Required Permissions

Salesforce admins need the Data Pipelines Base User permission set to clone and customize Data Processing Engine definitions. You also need this permission set to create and run schedule-triggered flows.

## Custom Permissions

To customize this feature, say by adding fields, you must create a custom permission set.

To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach is an alternative to cloning permission sets and makes sure that users always have the latest default permissions.

#### See Also

- [_Salesforce Help:_ Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)