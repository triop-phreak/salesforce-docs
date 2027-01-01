---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0141bac1ffb698c2846976785b205f6f2ad461947c1ba767e0963c920b35d312
title: Create a Site.com Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_website_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_website_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfe8a97b36504f2074519a83f99d1135fadff772b6781443b37000687fc9e2f9
description: To get started with Site.com, create a new blank site.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create a Site.com Site

To get started with Site.com, create a new blank site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89949e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89949e74 ">To create or import Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89949e74 "><samp class="parmname">Site.com Publisher User</samp> field enabled on the
              user detail page</td>

          </tr>
        </tbody>
      </table>

1. On the Site.com tab in the Site.com app, click **New**. Alternatively, in Site.com Studio, click **Create a New Site** in the site's dropdown menu.
2. Click **Create a Blank Website**.
3. Enter the site name.
4. Click **Create**. Your new website opens in Site.com Studio, where you can create page templates and site pages, and add functionality to it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You can't create, delete, or duplicate community sites in Site.com.

- **[Delete a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_delete.htm&release=264.0.0&type=5)**  
    You can delete any site that isn't published. If the site is published, you must first unpublish it before you can delete it.
- **[Duplicate a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_duplicate.htm&release=264.0.0&type=5)**  
    Create a copy of a site.
- **[Export a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_export.htm&release=264.0.0&type=5)**  
    You can export your site from Site.com to your hard drive. The site is exported in a packaged format with a .site extension, which you can import into another Salesforce organization. The maximum site size you can import is 2 GB.
- **[Import a Site.com Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_importing.htm&release=264.0.0&type=5)**  
    You can import an exported Site.com site into your organization. When you import a site, you’re given the site administrator role in the site. You can import a site file that was exported in Summer ’19 or later and has a maximum site size of 2 GB.
- **[Configure Site Properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_properties.htm&release=264.0.0&type=5)**  
    Set properties for the site, such as the home page, site name, and error page, and create an anonymous preview URL that allows other users to review the site before it goes live. The URL is always valid (unless you disable it) and shows the latest work in progress. It's only available to the people you send it to, and can't be found by search engines.
- **[Enable Clickjack Protection in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_clickjacking_enable.htm&release=264.0.0&type=5)**  
    Clickjacking is a type of attack that tricks users to click something, such as a button or link, because they perceive they are clicking something safe. Instead, the button or link performs malicious actions on your site, leading to data intrusion, unauthorized emails, changed credentials, or other site-specific results. Hidden iframes can be placed maliciously on site pages and entice users to click a button or link that appears below the hidden iframe. With clickjack protection, you can configure whether your browser allows external domains to frame your Site.com site pages.
- **[Site.com Version Overview](https://help.salesforce.com/s/articleView?id=platform.siteforce_versioning_overview.htm&release=264.0.0&type=5)**  
    Each time you publish your site, it's tracked as a version. You can restore your site back to one of the previously published versions. You can't select individual components when restoring; you must restore the complete site.
- **[Create URL Redirects in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_redirects.htm&release=264.0.0&type=5)**  
    If you move or reorganize pages in your site, search engines can have trouble finding the new page locations. To avoid this issue, set up URL redirects to inform users and search engines that site content has moved.
- **[Import External Websites into Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_external_import.htm&release=264.0.0&type=5)**  
    With Site.com Studio, you can import your existing website and recreate it automatically as a Site.com site, which prevents you from having to recode existing HTML pages.
- **[Copy and Overwrite a Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_sandbox.htm&release=264.0.0&type=5)**  
    Export a copy of your site, and then use the overwrite feature to replace your current production Site.com or Site.com community site with the exported file.
- **[Use the Metadata API to Deploy a Site](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_api_overview.htm&release=264.0.0&type=5)**  
    As a user, you can migrate a site from sandbox to production. You can use the Metadata API to create a deployable package for Site.com sites and Site.com Communities sites.

#### See Also

- [Create Site.com Page Templates](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_master_create.htm&release=264.0.0&type=5 "A page template lets you define the layout and functionality of site pages in one location. By adding common page elements to the template and then basing site pages on it, you can achieve a consistent look and feel throughout your site. And because a template-based page inherits the template's elements, you can make site-wide changes from one location.")
- [Create Site.com Pages](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_create.htm&release=264.0.0&type=5 "As a site administrator or designer, when you create a site page, you can choose to base it on a layout or page template.")
- [Edit Site.com Pages as a Designer or Site Administrator](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_edit.htm&release=264.0.0&type=5 "When working with page templates and site pages, you can add content, structure, and style, all in one place.")