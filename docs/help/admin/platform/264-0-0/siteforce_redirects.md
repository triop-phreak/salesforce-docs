---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65de1d18676237fde18acb13b4df77d359ff30f14590766601cb5a564e0b3361
title: Create URL Redirects in Site.com
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_redirects.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_redirects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63cbdcb52f3916c9929e31aec3aa0c5150c068355c5494f2c3b2dc6b8aff8019
description: If you move or reorganize pages in your site, search engines can have trouble finding the new page locations. To avoid this issue, set up URL redirects to inform users and search engines that site content has moved.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create URL Redirects in Site.com

If you move or reorganize pages in your site, search engines can have trouble finding the new page locations. To avoid this issue, set up URL redirects to inform users and search engines that site content has moved.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d161397e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161397e74 ">To build, edit, and manage Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161397e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

You can use URL redirects to:

- Maintain search engine ranking. For example, if you change a page's name from “Gadgets” to “Widgets,” creating a redirect rule from /Gadgets to /Widgets lets you restructure the site without affecting your page ranking.
- Make URLs more readable and memorable. For example, site visitors find long or numeric page names, such as /widget65AD890004ab9923, difficult to remember. Instead, you can provide them with a short, friendly URL, such as /widget, and create an alias that redirects to the correct page when the user uses the short URL alias.
- Assist with migration from another system to Site.com if you're still using the same domain. For example, if your old site ran on PHP, you can create a redirection rule from an old page, such as /index.php, to a new page in Site.com, such as /myNewPage.

To assign a redirect to a site page:

1. On the Overview tab, click **Site Configuration** | **URL Redirects**.
2. Click **Create a Redirect**.
3. Specify the Redirect type: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161397e166">Option</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161397e168">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161397e166 ">Permanent (301)</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161397e168 ">Select this option if you want users and search engines
                  to update the URL in their systems when visiting the page.
                  Users visiting a page redirected with this type are sent
                  seamlessly to the new page. Using a permanent redirect
                  ensures that your URLs retain their search engine popularity
                  ratings, and that search engines index the new page and
                  remove the obsolete source URL from their indexes.</td>
              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161397e166 ">Temporary (302)</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161397e168 ">Select this option if you want users and search engines
                  to keep using the original URL for the page. Search engines
                  interpret a 302 redirect as one that could change again at
                  any time, and though they index and serve up the content on
                  the new target page, they also keep the source URL in their
                  indexes.</td>
              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161397e166 ">Alias</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161397e168 ">
                  <p>Select this option if you don't want the URL to change in
                    the user's browser, but you want to redirect to a different
                    page. Search engines aren’t aware of the change or update
                    their records.</p>
                  <p style="margin-bottom:0;">Alias redirects only work when you redirect
                    from one Site.com page to another. You can't create an
                    alias to an external address.</p>
                </td>
              </tr>
            </tbody>
          </table>
4. Specify the former page location in the Redirect from field.
    - The page location must be a relative URL.
    - The page can have any valid extension type, such as .html or .php, and can contain parameters. Parameter order is irrelevant.
    - The URL can't contain anchors, such as /siteprefix/page.html#target.
    - You can create just one redirection rule _from_ a particular URL. If you create a rule with the same Redirect From information, the old rule is overwritten.
5. Specify the new page location in the Redirect to field, which can be a relative URL or a fully qualified URL with an http:// or https:// prefix. Unlike pages you're redirecting from, pages you're redirecting to can contain anchors.
6. To immediately enable the redirection rule, ensure Active is selected. To enable it at a later stage, deselect the property.
7. Click **Save**.

The URL Redirects section displays all URL redirection rules you've created for your site.

- Edit an assigned redirect rule by clicking **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png)** | **Edit Redirect**.
- Delete a redirect rule by clicking **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png)** | **Delete Redirect**.