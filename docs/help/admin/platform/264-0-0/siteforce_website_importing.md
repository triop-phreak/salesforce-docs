---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8f187d1389db1cebd9af3f775522478d08c2b425f9ec5518de7ea16c658c75b
title: Import a Site.com Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_website_importing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_website_importing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a845ba909a9c9f97682465de361569fbd274d595a37f1867a74937ae4e63d00f
description: You can import an exported Site.com site into your organization. When you import a site, you’re given the site administrator role in the site. You can import a site file that was exported in Summer ’19 or later and has a maximum site size of 2 GB.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Import a Site.com Site

You can import an exported Site.com site into your organization. When you import a site, you’re given the site administrator role in the site. You can import a site file that was exported in Summer ’19 or later and has a maximum site size of 2 GB.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218692e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218692e74 ">To create or import Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218692e74 "><samp class="parmname">Site.com Publisher User</samp> field enabled on the
              user detail page</td>

          </tr>
        </tbody>
      </table>

1. On the Site.com tab in the Site.com app, click **New**. Alternatively, in Site.com Studio, click **Create a New Site** in the site's dropdown menu.
2. Select **Import a Site or Template**.
3. Enter the site name.
4. To locate the exported site on your hard drive, click **Browse**. Exported sites have a .site extension.
5. Click **Create**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

- If you're importing a site that uses [data services](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_overview.htm&release=264.0.0&type=5 "Site.com data services combine many features that let you connect to standard and custom Salesforce objects. Retrieve data from your organization's objects and dynamically display it on your site pages, or alternatively, gather and submit data from your customers. And when you update data in your Salesforce object, the changes are reflected automatically on the live site—no site updates required!"), you must [set the data access permissions](https://help.salesforce.com/s/articleView?id=platform.siteforce_data_access_perms.htm&release=264.0.0&type=5 "Sites built with Site.com are publicly available, so visitors access the site via the Guest User license that's associated with the site.") in the imported site's guest user profile. Additionally, data repeaters, data tables, data functions, or forms can require reconfiguration.
- You can't create, delete, or duplicate community sites in Site.com.

#### See Also

- [Create a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_create.htm&release=264.0.0&type=5 "To get started with Site.com, create a new blank site.")
- [Export a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_export.htm&release=264.0.0&type=5 "You can export your site from Site.com to your hard drive. The site is exported in a packaged format with a .site extension, which you can import into another Salesforce organization. The maximum site size you can import is 2 GB.")