---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa2fd1fd5dce182088627ddb9a7d802a6d58cb039084e0c92271a13697f5de6d
title: Import External Websites into Site.com
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_website_external_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_website_external_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65374694a4de88710bd51483c3cdc7d809fc957d7016a3abc14d51d95f3c759e
description: With Site.com Studio, you can import your existing website and recreate it automatically as a Site.com site, which prevents you from having to recode existing HTML pages.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Import External Websites into Site.com

With Site.com Studio, you can import your existing website and recreate it automatically as a Site.com site, which prevents you from having to recode existing HTML pages.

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
            <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Create a zipped file of your website and the content with the desired folder structure. Create a Site.com site and then [import](https://help.salesforce.com/s/articleView?id=platform.siteforce_assets_import.htm&release=264.0.0&type=5 "Contributors, publishers, and site administrators can import a variety of assets, such as images, HTML pages, and PDFs, to use in a website. You can import assets and files individually, or use a zipped file. When importing entire websites or large numbers of assets, it’s easier to create a zipped file of the content with the desired folder structure. When importing the zipped file for a website, Site.com recreates your website and places everything in the same folder structure.") your zipped file.

During the creation of the new Site.com site, all your HTML pages and assets are copied into the new site in the same locations they are in the zipped file. Here are some guidelines for importing assets.

- Some code in style sheets doesn’t convert properly to the Site.com format. If the code doesn’t convert properly, you receive a warning message. You can continue to import the zipped file or stop the import. If you continue, the style sheet imports and you can then manually attach it to your pages.
- You can manually edit the HTML of the <head> section of a page using Edit Head Markup in the scripts section on the properties pane.
- The maximum file size you can import is 50 MB unless you import and _unzip_ a .zip file. In that case, you can import a .zip file of up to 200 MB if you select **Unzip files** during the import process. If your site is larger than 200 MB when zipped, you can create more than one zipped file and import them individually.
- Site.com attempts to format links correctly when importing a page. Links are checked in content blocks, custom code, and head script markup. You can check for any links that are broken on your page by using the link checker. Open the page, select **![Action Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png)** | **Find Broken Links**. A dialog displays showing any broken links. To fix the link, click **Edit**. The link opens in the HTML editor.

#### See Also

- [Import a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_importing.htm&release=264.0.0&type=5 "You can import an exported Site.com site into your organization. When you import a site, you’re given the site administrator role in the site. You can import a site file that was exported in Summer ’19 or later and has a maximum site size of 2 GB.")