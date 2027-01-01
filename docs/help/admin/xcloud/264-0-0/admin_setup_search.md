---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2c3883f9bd7a929a2e796405ef21a977788d66a1b021c8f9b85a1edcc321ef9
title: Find Items in Setup with Advanced Setup Search (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_setup_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ad2b5dc43e3fa48d58f33a80c2b081e0b37259c5f3bcbdbad0617b1ed1f6eba
description: With Advanced Setup Search, users can search for many types of items in Setup. These items including approval items, custom objects and fields, custom profiles, permission sets, workflow items, users, and so on.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Find Items in Setup with Advanced Setup Search (Beta)

With Advanced Setup Search, users can search for many types of items in Setup. These items including approval items, custom objects and fields, custom profiles, permission sets, workflow items, users, and so on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35865e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35865e76 ">To enable Advanced Setup Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35865e76 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35865e76 ">To search Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35865e76 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Advanced Setup Search is in beta. It is production quality but has known limitations.

To use Advanced Setup Search, verify that the Advanced Setup Search user interface setting is enabled. From Setup, enter User Interface in the Quick Find box, then select **User Interface**, then scroll to Enable Advanced Setup Search (Beta). If Advanced Setup Search is disabled, the Setup search box returns the titles of pages in the Setup menu, but not individual items that you created or edited in Setup.

Advanced Setup Search is multipurpose, allowing you to use it in different ways.

- To find Setup pages, type part or all of a Setup page name in the Setup Search box. As you type in this box, you immediately see Setup pages whose names match what you’re typing. Click the name of the page to open it.
- To find Setup records or objects, enter at least two consecutive characters of the item you want and click ![Search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/lookup.png) or press Enter. In the Setup Search Results page that appears, select the item you want from the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note Some searchable items (such as permission sets) aren’t available in some editions. Users can’t search for items that aren’t included in their edition.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

For example, let’s say you want to see all the installed packages in your organization. Enter inst. As you enter letters, the Setup menu shrinks to include only the menus and pages that match your search terms. You quickly see the link for the page you want (**Installed Packages**).

Next, perhaps you want to change the password for one of your users, Jane Smith. Enter smit and click ![Search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/resources-global/_corporate/images/lookup.png). From the Setup Search Results page, click the Jane Smith result to go directly to her user detail page.