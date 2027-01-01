---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f28ebe3ea7213e452725b7e8eeffa76e8bead19d11439fc8b64ba4e647b6f74
title: Subtab Apps in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/apps_classic_subtab_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11a6cf8b2e901aeb489bc012107c453de5bf56c7f13aabf8312282b80bdf43ee
description: An app is a group of tabs that work as a unit to provide application functionality. Similarly, a subtab app is a collection of tabs that appears on the Chatter profile page. A subtab app can include both default and custom tabs.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Subtab Apps in Salesforce Classic

An app is a group of tabs that work as a unit to provide application functionality. Similarly, a subtab app is a collection of tabs that appears on the Chatter profile page. A subtab app can include both default and custom tabs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Users can see different sets of tabs on the profile page depending on their context. Subtab apps are the various sets of tabs available on specific pages, such as users’ profile pages.

These default subtab apps determine which tabs display, depending on the user’s context.

 
| Subtab App | Displayed to the user when viewing... |
| --- | --- |
| Profile (Others) | Another user inside their internal org |
| Profile (Self) | Their own profile inside their internal org |
| Profile in Communities (Others) | Another user while inside a community. It’s shown only if Communities is enabled. |
| Profile in Communities (Self) | Their own profile inside a community. It’s shown only if Communities is enabled. |

End users can’t customize the display of subtab apps. Administrators can hide tabs within subtab apps using the Tab Hidden option in Tab Settings. Users can see tabs set to Default Off and Default On.

- **[Manage Subtab Apps in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_manage.htm&release=264.0.0&type=5)**  
    You can view and customize the subtab apps on users’ profile pages.
- **[Control Subtab App Visibility in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_visibility.htm&release=264.0.0&type=5)**  
    After you configure subtab apps, you can specify which users can see specific tabs on the profile page.