---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3ff6c9e943789cd709753d78e458a4da67c3e0729d267b334a2b9959163cc30
title: Converting Profiles to Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_convert_profiles_to_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_convert_profiles_to_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb8d3fe2d8bc62070433479918177991a2fed0d6b24fadd517441609433a5182
description: If your custom or standard profiles have a Salesforce license, you can use the User Access and Permissions Assistant app to convert them into a permission set that you can edit and assign.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Converting Profiles to Permission Sets

If your custom or standard profiles have a Salesforce license, you can use the User Access and Permissions Assistant app to convert them into a permission set that you can edit and assign.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This topic is about the User Access and Permissions Assistant app. For information on downloading this app from AppExchange and installing it, see [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.") in Salesforce Help.

Some profile features aren’t supported in permission sets and don’t convert.

- Defaults such as Default Apps, Default Tabs, Default Record Types
- Page Layout Assignments
- Login IP Ranges/Login Settings

- **[Convert a Profile to a Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_convert_profile_to_a_permission_set.htm&release=264.0.0&type=5)**  
    Convert a profile to an editable permission set using the User Access and Permissions Assistant.