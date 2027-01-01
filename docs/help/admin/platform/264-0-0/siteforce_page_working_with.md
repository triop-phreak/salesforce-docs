---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9a97fd6a7b75e8282522ca8ec72efb00645ec2e2a856e74551b49e39603eccb
title: Rename, Duplicate, and Convert Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_page_working_with.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_page_working_with.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 157a517886fae097be824bcff3b8c0e61c4d7160e052ee38433993db87b7cad6
description: When working with pages and templates, you can perform common tasks, such as renaming, deleting, or duplicating pages.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Rename, Duplicate, and Convert Pages

When working with pages and templates, you can perform common tasks, such as renaming, deleting, or duplicating pages.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122741e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e74 ">To build, edit, and manage Site.com sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

To access more page options, select or hover over a page on the Site Pages view of the Overview tab and click **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png)**.

To access more template options, select or hover over a template in the Page Templates view of the Overview tab and click **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_actions.png)**.

Alternatively, if the page or template is open, click **![Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_actions.png)** on the toolbar.

The available options vary for pages and templates:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.000000000000004%">
          <col style="width:72%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122741e139">Select</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122741e142">To...</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Edit</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">Open the page or template for editing. Alternatively,
              double-click the page or template.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Rename</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">Change the page or template name.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Preview</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">View the page in a browser window.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Duplicate</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">
              <p>Create a copy of the page or template.</p>
              <p style="margin-bottom:0;">Duplicating a page
                template doesn't duplicate the pages or templates based on
                it.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Delete</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">Remove a page or template. You can't delete a template that has
              pages based on it.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Create Child Template</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">Create a <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_page_master.htm&amp;release=264.0.0&amp;type=5">child template</a> based on
              the selected template.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Create Page from Template</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">Create a page based on the template.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Convert Site Page to Template</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">Change the page into a template.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Convert Template to Site Page</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">Change the template into a page. You can't convert a template
              that has pages based on it.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Edit Pages Based on Template</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">View and open the site pages that are based on the selected page
              template.</td>

          </tr>
          <tr class="">
            <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e139 ">
              <strong class="uicontrol">Add IP Restrictions</strong>
            </td>

            <td data-label="To..." class="slds-cell-wrap" style="vertical-align:top;" headers="d122741e142 ">Control access to the page or template by <a href="https://help.salesforce.com/s/articleView?id=platform.siteforce_ip_set.htm&amp;release=264.0.0&amp;type=5" title="Control site visitors' access to the pages, page templates, folders, and assets in your site by setting the range of permitted IP addresses.">restricting the range of permitted IP addresses</a>. When
              you create a page that's based on a template with IP restrictions,
              the page inherits the IP restrictions.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Edit Site.com Pages as a Designer or Site Administrator](https://help.salesforce.com/s/articleView?id=platform.siteforce_page_edit.htm&release=264.0.0&type=5 "When working with page templates and site pages, you can add content, structure, and style, all in one place.")
- [Using Site.com Studio as a Site Administrator or Designer](https://help.salesforce.com/s/articleView?id=platform.siteforce_overview_studio.htm&release=264.0.0&type=5 "Site.com Studio provides a dedicated site-building environment for site administrators and designers.")