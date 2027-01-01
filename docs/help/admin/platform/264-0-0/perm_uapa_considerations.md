---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c754de0911995e5b070c1e131f3c1ba17d120131ce4f2614a1d4035b5c1e15df
title: User Access and Permissions Assistant Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b971879622a7fcf79f6d9c19a26c823a9647685b1753574731c80b156efb526a
description: Be aware of these considerations and special behaviors for the User Access and Permissions Assistant.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# User Access and Permissions Assistant Considerations

Be aware of these considerations and special behaviors for the User Access and Permissions Assistant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This topic is about the User Access and Permissions Assistant app. For information on downloading this app from AppExchange and installing it, see [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.") in Salesforce Help.

## Accessing the User Access and Permissions Assistant

Verify that the user for the app has been assigned these permission sets.

- User Access & Permissions Assistant Access
- The permission set created during installation to access the Tooling API Credential
- If necessary, any additional permission sets created with the required permissions

## Analyzer

When you analyze by user, you must refresh the User Access and Permissions Assistant app each time you want to analyze permissions on a subsequent user.

To refresh the Analyzer feature, select another function, such as Converter or Report, and then return to Permissions Analyzer. Alternately, you can refresh your browser tab.

If you have more than 5,000 users, you can experience slowness and the user that you want to select may not display in the user list.

## Converting Profiles to Permission Sets

When converting a profile to a permission set, a variety of factors can cause some records to fail to convert.

- If permissions are associated with deactivated or deprecated features, or bad data, it’s possible that the permissions don’t convert.
- If Apex classes are running at the time of conversion, it’s possible that Setup Entity Access permissions don’t convert.

The User Access and Permissions Assistant only supports converting profiles with a Salesforce license.

#### See Also

- [Analyze Your Permission Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_analyze_perm_assignments.htm&release=264.0.0&type=5 "Review your org’s permission assignments using the to quickly determine the permissions that a user has and the configuration that grants a specific permission.")
- [Converting Profiles to Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_convert_profiles_to_permsets.htm&release=264.0.0&type=5 "If your custom or standard profiles have a Salesforce license, you can use the User Access and Permissions Assistant app to convert them into a permission set that you can edit and assign.")
- [Manage Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_manage_permset_groups.htm&release=264.0.0&type=5 "Use the User Access and Permissions Assistant app to create, modify, or remove permission set groups. You can also assign or unassign permission set groups and add or remove permission sets to groups.")