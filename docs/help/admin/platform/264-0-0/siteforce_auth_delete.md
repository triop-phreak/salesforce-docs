---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5c97f573525cff63acf33cf0d2fe91831ded953b32fd41920c845c76f368a41
title: Remove Site.com Authorization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_auth_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84e27105ee04f049f36d1c08e88463a0173aff1b5f762895e258e08a983b3fec
description: You can remove authorization for a resource by either deleting it from the authorization table under Site Configuration, or by deselecting Requires Authorization from the Actions menu.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Remove Site.com Authorization

You can remove authorization for a resource by either deleting it from the authorization table under Site Configuration, or by deselecting **Requires Authorization** from the Actions menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122993e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122993e75 ">To manage authorization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122993e75 ">You must be an administrative user on the site</td>

          </tr>
        </tbody>
      </table>

1. Open your site for editing.
2. Click **Site Configuration** | **Authorization**.
3. From the authorization table, click **Delete** next to the item you want to remove. Alternatively, navigate to the All Site Content view. Select the resource. From the Actions ![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png) menu, deselect **Requires Authorization**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example If a resource is explicitly marked as private using the Actions menu, then you must remove authorization from it using the Actions menu. For example, if a page marked private is dragged into a folder that's public, it remains private. Likewise, if you drag it into a folder that's already private, and remove the authorization on that folder, the page is still private.

#### See Also

- [Setting Custom Authorization](https://help.salesforce.com/s/articleView?id=platform.siteforce_auth_custom.htm&release=264.0.0&type=5 "When you select Custom authorization, you get a great deal of flexibility in controlling access to your site. Not only can you control who has access to top level resources, like folders and pages, but you can also set access at the individual resource level.")