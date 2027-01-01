---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7665ad8a494512169e0abc54dcd9067a982530209154ee835ddb5f07c384468b
title: List Builder for Data Cloud Segment Add-Ons and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/list_builder_for_data_cloud_segment_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f9eaa7ef544185ae2c703caf3d7aa201afffdbe5717433f600972be069be38b
description: Users access List Builder for Data Cloud Segment in their Salesforce org, including Companion org, through supported editions, add-ons, and permissions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# List Builder for Data Cloud Segment Add-Ons and Permissions

Users access List Builder for Data Cloud Segment in their Salesforce org, including Companion org, through supported editions, add-ons, and permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Required Add-Ons

The products and add-on licenses in your Salesforce org determine whether you have List Builder for Data Cloud Segment. These add-ons are required:

- CDP Data Spaces
- Industry Sales Excellence
- Segmentation and Activation
- Sonic Embedded Store Base
- Customer Data Platform

## Required Permissions

List Builder for Data Cloud Segment works with Actionable Segmentation and Data Cloud, so you must assign these permission sets to your users:

- Data Space: Assign this permission set to users so that they can work within their assigned data spaces and use List Builder for Data Cloud Segment.
- Actionable Segmentation: Assign this permission set to the users who set up and use List Builder for Data Cloud Segment.
- Data Cloud: Assign the Data Cloud Architect (formerly known as Data Cloud Admin), Data Pipelines Base User, Data Cloud for Marketing Admin, Data Cloud Activation Manager (formerly known as Data Cloud Marketing Manager) or Data Cloud Activation Specialist (formerly known as Data Cloud Marketing Specialist) permission set based on the requirements of your users. See [**Data 360 Standard Permission Sets**.](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US)
- Standard Object Permissions: Enable the Read, Create, Edit, and Delete permissions for the Actionable List, Actionable List Member, and Actionable List Column objects.
- View Setup and Configuration: Assign this permission set to sales and service executives to create and configure actionable lists.

To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup.

## Customizing Permissions

If you customize List Builder for Data Cloud Segment—for example, by adding fields—create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach is an alternative to cloning permission sets and ensures that users always have the latest default permissions.

#### See Also

- [Actionable Segmentation Permission Sets](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_assign_permissions.htm&type=5&language=en_US)
- [Data Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)