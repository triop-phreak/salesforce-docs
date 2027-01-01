---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0086a09ebcd4311dd54082894eccd99e7fd6533387acc6eab204df5f2ef21a5
title: Adding Tags to the Sidebar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_tag_add_sidebar.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_tag_add_sidebar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30e2196ef16d246c6ec3a50cc6e8594137933cf80b74486a0cde6ce84f9af877
description: When you enable tags for your organization, you can add the Tags component to your users' sidebar.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Adding Tags to the Sidebar

When you enable tags for your organization, you can add the Tags component to your users' sidebar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Tag settings available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53566e63">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53566e63 ">To modify tag settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53566e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

This component allows users to navigate to the Tags page where they can browse, search, and manage their tags. It also lists each user's most recently used tags. To add this component:

1. From Setup, enter Home Page Layouts in the Quick Find box, then select **Home Page Layouts**.
2. Next to a home page layout that you want to modify, click **Edit**.
3. Select the Tags checkbox and click **Next**.
4. Arrange the Tags component on your page layout as desired, and click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip If you want the Tags component to appear on all pages and not just the Home tab, from Setup, enter User Interface in the Quick Find box, then select **User Interface**, and select Show Custom Sidebar Components on All Pages.

#### See Also

- [Topics and Tags Settings](https://help.salesforce.com/s/articleView?id=platform.customize_tags.htm&release=264.0.0&type=5 "Topics on objects allow users to add topics to records so they can organize them by common themes. With Chatter enabled, users can also see related posts and comments. Enabling topics for an object disables public tags on records of that object type. Personal tags aren’t affected.")