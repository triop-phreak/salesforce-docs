---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66c2e401abc8f84f434131886ccbf8db8705a90b7c9c698b3603ee28a102d6f8
title: Manage Salesforce Sites Standard Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sites_standard_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sites_standard_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1813547a836bacb747673eab97512ac8d5dabd7b816f571d5b30b11203a22024
description: Control the standard pages users see for your site. Salesforce Sites uses Visualforce pages for all site and error pages. Lightning Platform also provides some standard pages that you can use. Before you can use a page for your site, enable the page for the site. If a page isn’t listed under Site Standard Pages, Salesforce displays an authorization required error.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Salesforce Sites Standard Pages

Control the standard pages users see for your site. Salesforce Sites uses Visualforce pages for all site and error pages. Lightning Platform also provides some standard pages that you can use. Before you can use a page for your site, enable the page for the site. If a page isn’t listed under Site Standard Pages, Salesforce displays an authorization required error.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d220050e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d220050e72 ">To create and edit Salesforce Sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d220050e72 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sites, and then select **Sites**.
2. Click the name of the site you want to view.
3. Click **Edit** on the Site Standard Pages related list.
4. Use the **Add** and **Remove** buttons to enable or disable the following standard pages for your site.
    
    - Home Page—The standard page associated with the Home tab (/home/home.jsp).
    - Ideas Pages—The standard pages associated with ideas. If you want to use default ideas pages (for example, IdeasHome), enable these pages.
    - Answers Pages—The standard pages associated with answers. If you want to use default answers pages (for example, AnswersHome), enable these pages.
    - Search Pages—The standard Salesforce search pages. To allow public users to perform standard searches, enable these pages.
    - Lookup Pages—The standard Salesforce lookup pages. These pages are the windows associated with lookup fields on Visualforce pages.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Disable any pages that you aren’t actively using in your site. Otherwise, those pages can be accessible to public users. Also, make sure to set up private sharing to restrict search and lookup access for public users.
5. Save your changes.