---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48eded3eb6d2bbfc300205d99850b5d601e530972deb6ac0c706d6948a557940
title: Add Chatter News or Group Feeds to Community Site.com Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_communities_widgets.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_widgets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1f39380b3625d99ca2cfc872fffe00066edb9ec7854d8c6265f028e3d50ea9d
description: Use the Chatter News Feed to display a Chatter feed on your site pages, or display the feeds of a particular group using the Chatter Group Feed.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Add Chatter News or Group Feeds to Community Site.com Pages

Use the Chatter News Feed to display a Chatter feed on your site pages, or display the feeds of a particular group using the Chatter Group Feed.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91114e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91114e74 ">To build, edit, and manage a community’s Site.com custom
              pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91114e74 ">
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

1. Drag the **News Feed** or **Group Feed** from the Widgets section of the Page Elements pane onto the page.
    
    When you add a widget to a page, it creates a copy or instance of the widget. You can’t edit the content of a widget, but you can edit the properties.
2. If you’re adding a group feed, enter the Group ID in the Properties pane.
    
    The Group ID determines which group feed is displayed on your page. If you want to show the feeds for multiple groups, you can include more than one group feed on a page.
3. Preview the page to test the feed, or use Live Mode to see how the feed renders in different mobile devices.

Consider the following limitations when using a news or group feed in your community Site.com sites:

- Chatter news and group feeds only appear if a user is logged in to the community. They don't appear to guest users or in anonymous preview mode.
- Chatter news and group feeds don’t render appropriately on pages less than 700 px wide. We recommend a minimum page width of 700 px to view full content. We also recommend using a white background.
- Chatter news and group feeds only inherit some page branding elements.