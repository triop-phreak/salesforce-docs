---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c197c80a44e2707c05f2a08e2c22c6a0778f05fec65ed8e49135f0566a873685
title: Create Site.com Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_page_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_page_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d7605d512a966d41b575dd1705256672dd2dbf043ce9e36b92091bdc32c2180
description: As a site administrator or designer, when you create a site page, you can choose to base it on a layout or page template.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Site.com Pages

As a site administrator or designer, when you create a site page, you can choose to base it on a layout or page template.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18762e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18762e74 ">To build, edit, and manage Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18762e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

As a site administrator or designer, when you create a site page, you can choose to base it on a [page template](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_master.htm&release=264.0.0&type=5 "Before you begin building the pages of your website, take some time to plan the pages you need, and in particular, which pages have a similar layout. When you've decided on the layout, the quickest method is to use a page template to build the basic layout."). If you're creating several site pages that have common page elements, such as a navigation menu, you can save time and effort and achieve a consistent look and feel by [creating a page template](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_master_create.htm&release=264.0.0&type=5 "A page template lets you define the layout and functionality of site pages in one location. By adding common page elements to the template and then basing site pages on it, you can achieve a consistent look and feel throughout your site. And because a template-based page inherits the template's elements, you can make site-wide changes from one location.") first and then basing your site pages on it. Alternatively, if none of your site pages have a similar structure or if you need to create a one-off site page that doesn't follow the overall site design, such as a home page, you can create a page based on a basic layout.

Create Site Pages from a Layout

Start from scratch with a completely blank page or use a basic page layout.

1. Hover over **Site Pages** on the Overview tab and click **New**, or click **New** | **Site Page** when the Site Pages view is open.
2. Enter the site page name. Page names can't include spaces or special characters, such as #, ?, or @.
3. Click **Layouts** and select either a blank page or a predefined page layout, such as a page with a header and footer.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Predefined page layouts use [panels](https://help.salesforce.com/s/articleView?id=platform.siteforce_panel_add.htm&release=264.0.0&type=5 "A panel is a useful layout tool that defines the logical divisions of your page and lets you group page elements together for easy movement and positioning. Think of it as a container for other page elements, including other panels, or as a div that wraps around the content placed within it. Panels are ideal for adding editable areas to page templates.") to create columns, headers, and footers. These panels use inline CSS to set their position, so you can easily modify the layout after the page is created. However, if you're familiar with CSS and prefer using CSS rules, you can remove the inline style by selecting the panel, deleting the code from the Code tab in the Style pane (![Style](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_css.png)), and clicking **Apply**.
4. Choose a layout mode:
    - To expand the page to fill the width of the browser window, click **Full width**.
    - To set the page width, click **Fixed width** and enter the width.
5. Click **Create**. The site page opens.

Create Site Pages from a Page Template

If you created a page template, you can base your site pages on it.

The quickest option is to:

1. Select the template in the Page Templates view and click **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png)** | **Create Page from Template**. Alternatively, click **Page Actions** | **Create Page from Template** if the template is open.
2. Enter the site page name. Page names can't include spaces or special characters, such as #, ?, or @.
3. Click **Create**. The site page opens.

Alternatively:

1. Hover over **Site Pages** on the Overview tab and click **New**, or click **New** | **Site Page** when the Site Pages view is open.
2. Enter the site page name. Page names can't include spaces or special characters, such as #, ?, or @.
3. Click **Page templates** and select the page template.
4. Click **Create**. The site page opens.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip You can also create pages by [converting or duplicating other pages](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_working_with.htm&release=264.0.0&type=5 "When working with pages and templates, you can perform common tasks, such as renaming, deleting, or duplicating pages.").

#### See Also

- [Edit Site.com Pages as a Designer or Site Administrator](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_edit.htm&release=264.0.0&type=5 "When working with page templates and site pages, you can add content, structure, and style, all in one place.")
- [Add Site.com Page Elements](https://help.salesforce.com/s/articleView?id=platform.siteforce_objects_add.htm&release=264.0.0&type=5 "Page elements are the building blocks of your site pages and page templates. Panel elements add structure to your pages. You can think of both pages and panels as “containers” for the page elements that you add to them.")