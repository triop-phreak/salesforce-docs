---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82933ea8d82bebdc6f6765af06d50ed5bfc3755b68abae3ff3b0b16e31867f1e
title: Configure Permissions and Access in Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_permissions_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f9e2ab6e416ae698ff7c473a69e3ccff2322e339fa0a995b97ef6323cd4ed35
description: Configure object, field, and user permissions as well as other access and feature settings in permission sets.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure Permissions and Access in Permission Sets

Configure object, field, and user permissions as well as other access and feature settings in permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

Create permission sets that contain all the permission and settings for a specific job or task. In permission sets, you can configure the following:

- [Object permissions](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&release=264.0.0&type=5 "Object permissions determine the base-level access users have to create, read, edit, and delete records for each object. Permissions sets are the recommended feature for managing object permissions.")
- [User permissions](https://help.salesforce.com/s/articleView?id=platform.perm_sets_app_perms.htm&release=264.0.0&type=5 "User permissions specify what tasks users can perform and what features users can access. In permission sets, you enable user permissions in the App Permissions and System Permissions sections.") (app permissions and system permissions)
- [Field permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_fls.htm&release=264.0.0&type=5 "Field permissions specify the access level for each field in an object.")
- [Custom permissions](https://help.salesforce.com/s/articleView?id=platform.perm_sets_custom_perms.htm&release=264.0.0&type=5 "Custom permissions give you a way to provide access to custom processes or apps. After you’ve created a custom permission and associated it with a process or app, you can enable the permission in permission sets.")
- [Tab settings](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&release=264.0.0&type=5 "Tab settings specify a tab’s availability in App Launcher or the All Tabs page and its default visibility in apps.")
- [Record types](https://help.salesforce.com/s/articleView?id=platform.perm_sets_record_types_assign.htm&release=264.0.0&type=5 "You can assign record types to users in permission sets.") (not defaults)
- [Visualforce page access](https://help.salesforce.com/s/articleView?id=platform.perm_sets_visualforce_access.htm&release=264.0.0&type=5 "You can specify access to Visualforce pages in permission sets.")
- [Apex class access](https://help.salesforce.com/s/articleView?id=platform.perm_sets_setting_apex_access.htm&type=5&language=en_US)
- Connected app access
- [Assigned apps](https://help.salesforce.com/s/articleView?id=platform.perm_sets_assigning_apps.htm&release=264.0.0&type=5 "Assigned app settings specify the apps that users can select in the Lightning Platform app menu.") (not defaults)

Depending on your Salesforce org, settings for other features and apps are available to configure in permission sets.