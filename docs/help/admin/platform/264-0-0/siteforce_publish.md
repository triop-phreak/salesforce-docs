---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11d421d8937c20606f75b5eef4523ebadc711a602a785e6d7f41ca2b189c090d
title: Publish Site Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f68bcc094baa9038313a57375a34b27a7d32155f2190866fa0a10d4ef51a269d
description: When you publish a site in Site.com, you make its pages and assets live on the Internet so site visitors can access them.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Publish Site Changes

When you publish a site in Site.com, you make its pages and assets live on the Internet so site visitors can access them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                and <strong>Unlimited</strong> Editions</p>
              <p style="margin-bottom:0;">Available (with limitations) in:
                <strong>Developer</strong> Edition
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139153e77">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139153e77 ">To manage domains and publish Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139153e77 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator role assigned at the
                site level</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you publish your site for the first time, you must [set the site's domain information](https://help.salesforce.com/s/articleView?id=platform.siteforce_domains_map.htm&release=264.0.0&type=5 "Before you can publish your site to the Internet, you must set the site's domain information."). If you don't set up your domain, you're prompted to do so during the publishing process.

You can publish your entire site or just specific items.

1. Click **Publish Changes...**.
2. To publish:
    
    - All recent changes, ensure **Site-wide changes** is selected.
    - Specific items, select **Only selected items** and select the relevant items.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note If you select an item that has dependencies, the dependent items are also selected. For example, if you select a page, but you changed the page and the style sheet that it relies on, the style sheet is also selected. Click **View** to see the list of dependencies. You can't deselect an item if it's a critical dependency for another selected item.
3. Click **Next** and then review the list of items to be published.
4. Click **Next** and then add a publishing note, if necessary. The note appears in the Description column of the Change History view.
5. Click **Publish**.

You receive an email notification when your site changes go live.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

You can't publish your site from the sandbox.

Site.com Studio’s publish feature doesn’t support Experience Builder sites.

#### See Also

- [Publish and Manage Live Sites](https://help.salesforce.com/s/articleView?id=platform.siteforce_publish_map.htm&release=264.0.0&type=5 "When you publish a site in Site.com, you make its pages and assets live on the Internet so site visitors can access them.")
- [Take a Site Offline](https://help.salesforce.com/s/articleView?id=platform.siteforce_publish_offline.htm&release=264.0.0&type=5 "Unpublish and delete a Site.com site.")