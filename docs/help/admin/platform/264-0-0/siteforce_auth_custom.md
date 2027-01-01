---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e530ded532c39b88a49455e7f288963f5ce11e5fe8ef669ce09faef2c0a1d30
title: Setting Custom Authorization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_auth_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93c33f8a125fa25eaafb80b9799fc1c61a83e3886f303b0d28dbeeb9a0b1aa6b
description: When you select Custom authorization, you get a great deal of flexibility in controlling access to your site. Not only can you control who has access to top level resources, like folders and pages, but you can also set access at the individual resource level.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Setting Custom Authorization

When you select Custom authorization, you get a great deal of flexibility in controlling access to your site. Not only can you control who has access to top level resources, like folders and pages, but you can also set access at the individual resource level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45129e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45129e72 ">To manage authorization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45129e72 ">You must be an administrative user on the site</td>

          </tr>
        </tbody>
      </table>

Using Custom authorization at the folder level is a great way to make a large number of resources private without having to mark them individually. Let’s say you periodically run sale offers for your paid users. If you drag all the sale pages into a special folder you mark for authorization, they instantly inherit the folder’s setting. Users will need to log in to access them. Plus, if you decide to make one of the sale pages available to everyone, you can simply drag it back into a public folder, or to the root of the All Site Content area.

1. Open you site for editing.
2. Click **Site Configuration** | **Authorization**.
3. Select **Custom**.
4. Click **All Site Content**.
5. Create a folder to hold the private pages if it doesn’t already exist.
6. From the folder’s Actions ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png) menu, select **Requires Authorization**. You’ll see the lock ![authorization lock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_authlock.png) appear on the folder. It is now private.
7. Drag any pages you want to make private into the folder. A lock ![authorization lock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_authlock.png) appears on them too.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example Let’s take another example. If you have a page that you’d like to keep private no matter where it resides, you can set its authorization using the Actions menu. After you set it at the individual resource level, it remains private even if you drag it into a folder that isn’t set to private. In other words, an resource marked private is always private until you deselect **Requires Authorization** on the Actions menu.

If you check the Authorization page, you’ll see all folders and resources marked private are listed in the authorization table where you can view and delete them.

#### See Also

- [Remove Site.com Authorization](https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_delete.htm&release=264.0.0&type=5 "You can remove authorization for a resource by either deleting it from the authorization table under Site Configuration, or by deselecting Requires Authorization from the Actions menu.")