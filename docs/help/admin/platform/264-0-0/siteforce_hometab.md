---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ed12c55eace9710114ddede707592e82b9e593e7448fdaf5838dd128b42c440
title: Site.com Tab Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_hometab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_hometab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c74dacceb274c589a180a8bb6f4f751b3102841d6e83b5ac9cc873b8c99c2856
description: If you can't see the Site.com tab, go to the Site.com app. It's available in the Lightning Platform app menu in the Salesforce header. Then click the Site.com tab to view the list of your Site.com sites.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Site.com Tab Overview

If you can't see the Site.com tab, go to the Site.com app. It's available in the Lightning Platform app menu in the Salesforce header. Then click the Site.com tab to view the list of your Site.com sites.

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
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86251e72">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86251e72 ">To create or import Site.com sites:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86251e72 "><samp class="parmname">Site.com Publisher User</samp> field enabled on the
            user detail page</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86251e72 ">To build, edit, and manage Site.com sites:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86251e72 ">
            <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
              user detail page</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Site administrator or designer role
              assigned at the site level</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86251e72 ">To edit only content in Site.com sites:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86251e72 ">
            <p><samp class="parmname">Site.com Contributor User</samp> field enabled on the
              user detail page</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Contributor role assigned at the site
              level</p>
          </td>

        </tr>
      </tbody>
    </table>

From this page you can:

- Click **New** to [create](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_create.htm&release=264.0.0&type=5 "To get started with Site.com, create a new blank site.") or [import](https://help.salesforce.com/s/articleView?id=platform.siteforce_website_importing.htm&release=264.0.0&type=5 "You can import an exported Site.com site into your organization. When you import a site, you’re given the site administrator role in the site. You can import a site file that was exported in Summer ’19 or later and has a maximum site size of 2 GB.") a site. Only users with the Site.com Publisher User field enabled on their user detail page can create and import sites.
- Filter the sites you see by selecting a predefined list from the dropdown list. My Sites shows the sites you can access and your role. All Sites shows all the sites in your organization even if you don't have access to some of them.
- Click **Edit** next to a site to open it in Site.com Studio.
- Click **Preview** next to a site to see how it looks when rendered in a browser window.
- Click **![menu arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_arrowdrop.png)** next to a site to duplicate, export, or delete it. Only users with the Site.com Publisher User field enabled on their user detail page and the role of site administrator or designer can duplicate, export, and delete sites. If a site has been published, you can't delete it until you [take it offline](https://help.salesforce.com/s/articleView?id=platform.siteforce_publish_offline.htm&release=264.0.0&type=5 "Unpublish and delete a Site.com site.").
- See the status of your site.
    - In Development—The site has never been published.
    - Published—The site has been published at least one time.
- Click the title of any column to sort your site list. By default, sites are sorted by name.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You can't create, delete, or duplicate community sites in Site.com.

#### See Also

- [Using Site.com Studio as a Site Administrator or Designer](https://help.salesforce.com/s/articleView?id=platform.siteforce_overview_studio.htm&release=264.0.0&type=5 "Site.com Studio provides a dedicated site-building environment for site administrators and designers.")
- [Using Site.com Studio as a Contributor](https://help.salesforce.com/s/articleView?id=platform.siteforce_editor_overview_studio.htm&release=264.0.0&type=5 "Site.com Studio provides a dedicated content-editing environment for contributors.")
- [Plan and Implement a Site.com Website](https://help.salesforce.com/s/articleView?id=platform.siteforce_workflow.htm&release=264.0.0&type=5 "There are many approaches to building a website. The process that best suits your needs depends on many factors, such as the size of your team and the tasks you're responsible for. If you're a site administrator or designer, you’re involved in every stage, including adding and maintaining the site's content. Alternatively, you can have contributors who add, edit, and maintain this content. And if you're a contributor, you can be responsible for editing and updating all of the site's content, or you can work with other contributors, designers, and site administrators to bring the site to completion. There are various stages involved in creating a site with Site.com.")