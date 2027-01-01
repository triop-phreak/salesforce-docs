---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcdfba6a0f620756e17338315e4ee42b5b260d20c6acc4aca0d8af45453c4f76
title: Managing Home Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_home_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_home_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b458918d29ed1434f58873a099b4d49595e1dca5e3d3f2b6220828bfbb4322ea
description: Set the page or dashboard that users and groups land on when they log in to Apromore, and remove a home page to return to the default. For example, send all process managers to the KPIs & Metrics page so they see metric information as soon as they sign in.
products:
  - Data 360
release: "264"
---
# Managing Home Pages

Set the page or dashboard that users and groups land on when they log in to Apromore, and remove a home page to return to the default. For example, send all process managers to the KPIs & Metrics page so they see metric information as soon as they sign in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

A home page is the page or dashboard that opens when a user logs in. Set home pages to point people to the content that's most relevant to their work. To set or manage home pages, you need the Manage Users permission.

Apromore determines which home page a user sees based on this precedence:

- If you can't view an assigned page, your home page defaults to **Home folders** until you're granted access.
- Changing your own home page in the **User manager** page overrides a home page that an administrator assigns to you, and vice versa — an administrator can also override a home page that you set.
- If you belong to multiple groups that each have a home page, and you don't have a personal home page, you get the home page that's assigned most recently.

- **[Set Home Pages](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_home_pages_set.htm&release=264.0.0&type=5)**  
    Set the page or dashboard that users and groups land on when they log in to Apromore, so they reach the information most relevant to their role right away. For example, send process managers to the KPIs and Metrics page.
- **[Remove a Home Page](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_home_pages_remove.htm&release=264.0.0&type=5)**  
    Remove a home page from a user or group in Apromore to return them to the default page.