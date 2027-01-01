---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a8871332b589ef041153c1d46941cb7f1d3ff4aab4dded7f71d85bc6dce4db2
title: Assign User Permission to Manage Asset Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_asset_migration_permission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_permission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eff39027839c7b6265fcc3db59b7c1092afc32ac752389d052ca3ca041bd92c5
description: Before users can create and manage asset data in Revenue Cloud, turn on Revenue Cloud and assign your users the required permission.
products:
  - Revenue Cloud
release: "264"
---
# Assign User Permission to Manage Asset Data

Before users can create and manage asset data in Revenue Cloud, turn on Revenue Cloud and assign your users the required permission.

## Turn on Revenue Cloud

Turn on Enable Revenue Cloud Features on the Revenue Settings page.

See [Enabling Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&language=en_US).

## Assign the Access Lifecycle-Managed Assets User Permission

Assign the Access Lifecycle-Managed Assets user permission to the necessary users.

1. [Create a permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US).
    
    Don’t assign any permission set license.
2. Edit the permission set.
3. Search for the Access Lifecycle-Managed Assets user permission and enable it.
4. Save your changes.
5. [Assign the permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US) that you created to the necessary users.

## Configure Object and Field-Level Security

Assign the necessary access to the necessary objects and fields.

1. [Assign Read, Create, Edit, and Delete access](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&language=en_US) to the Asset, Asset Action, and Asset State Period objects to the profiles of your users.
2. [Assign the required access](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&language=en_US) to the necessary Asset, Asset Action, and Asset State Period fields to the profiles of your users.

## Verify User Access

If the New button on the Asset Actions and Asset State Periods related lists of Asset records is visible, users have the required access to create and manage asset data. With this access, they can manage Asset Action, Asset State Period, and Asset State Period Attribute records, as well as Customer Asset Lifecycle Management fields by using composite, composite graph, and sObject APIs.

![Asset State Periods and Asset Actions related lists with the New button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/rev_cloud_data_migration/asset_related_lists_new_button.png)

After you verify user access, your users can migrate product and price book entry data that your asset data references, and then migrate asset data to Revenue Cloud.