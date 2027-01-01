---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7a31a9989eff644ff27316b5b7f87259a522654d6e0220103c568b6b25fa26f
title: Duplicate a Site.com Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_website_duplicate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_website_duplicate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3202e59af83b3792ea2cc63a248fe4d0bd02f63ad48f28b505c50553ef7a2e4c
description: Create a copy of a site.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Duplicate a Site.com Site

Create a copy of a site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194532e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194532e74 ">To build, edit, and manage Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194532e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

To create a copy of a site:

1. On the Site.com tab in the Site.com app, select the site and click **![menu arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_arrowdrop.png)** | **Duplicate**. Alternatively, on the Overview tab in Site.com Studio, click **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_actions.png)** | **Duplicate This Site**.
2. Enter a name for the site.
3. Click **Create**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

- If you're creating a copy of a site that uses [data services](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_overview.htm&release=264.0.0&type=5 "Site.com data services combine many features that let you connect to standard and custom Salesforce objects. Retrieve data from your organization's objects and dynamically display it on your site pages, or alternatively, gather and submit data from your customers. And when you update data in your Salesforce object, the changes are reflected automatically on the live site—no site updates required!"), you must [set the data access permissions](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_access_perms.htm&release=264.0.0&type=5 "Sites built with Site.com are publicly available, so visitors access the site via the Guest User license that's associated with the site.") in the new site's guest user profile.
- You can't create, delete, or duplicate community sites in Site.com.

#### See Also

- [Create a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_create.htm&release=264.0.0&type=5 "To get started with Site.com, create a new blank site.")
- [Export a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_export.htm&release=264.0.0&type=5 "You can export your site from Site.com to your hard drive. The site is exported in a packaged format with a .site extension, which you can import into another Salesforce organization. The maximum site size you can import is 2 GB.")
- [Import a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_importing.htm&release=264.0.0&type=5 "You can import an exported Site.com site into your organization. When you import a site, you’re given the site administrator role in the site. You can import a site file that was exported in Summer ’19 or later and has a maximum site size of 2 GB.")