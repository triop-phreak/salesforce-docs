---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2da01b0bf7be80898680ebf6cf4af8ad9cf60d737e8427e9ae29c3622178f3de
title: Determine the URL of a Site.com Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_communities_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 141c852cb09499dd28d697b26d618d2e9a6b8fa90cef4f766ca4a8a4f2d80565
description: Determine a Site.com page’s URL to let your users access it directly, make it the home page for your community, and more.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Determine the URL of a Site.com Page

Determine a Site.com page’s URL to let your users access it directly, make it the home page for your community, and more.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49040e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49040e74 ">To build, edit, and manage a community’s Site.com custom
              pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49040e74 ">
              <p>Create and Set Up Communities</p>
              <p>OR</p>
              <p><samp class="parmname">Site.com
                  Publisher User</samp> field enabled on the user detail
                page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

After you create a Site.com page, you can determine the page’s URL to:

- Provide your users with a URL that lets them access a public page directly.
- Create a link to the page from other pages, including Salesforce Sites and Visualforce pages.
- Make it the home page for your community using a URL redirect in Salesforce Sites.
- Add a private page to a web tab in your community.

1. To determine the correct URL for the page:
    - From the Create Community wizard, click **Customize**.
    - If you navigated away from the Create Community wizard, click **Customize** | **Communities** | **All Communities**, then click the **Manage** button next to the community name.
2. Click **Administration Settings**.
3. Copy the URL displayed on the page and paste it into a text editor.
4. To create a URL that points to:
    
    - The Site.com site’s home page, append /s/ to the URL. For example, https://MyDomainName.my.site.com/ExperienceCloudSiteName/s/.
    - A specific Site.com page, append /s/<page\_name>, where <page\_name> is the name of the Site.com page. For example, https://MyDomainName.my.site.com/ExperienceCloudSiteName/s/promotion.
    
    The URL is case-sensitive and “s” must be lowercase.

#### See Also

- [Add Authenticated Site.com Pages to Community Tabs](https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_tab.htm&release=264.0.0&type=5 "After you create a private Site.com page, you can add the page to a tab in your community.")
- [Salesforce Sites URL Redirects](https://help.salesforce.com/s/articleView?id=platform.sites_redirects.htm&release=264.0.0&type=5 "If you move or reorganize pages on your Salesforce Site, search engines can have trouble finding the new page locations. To avoid this issue, set up site URL redirects to inform users and search engines that site content has moved.")