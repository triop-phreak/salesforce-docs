---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 217dd1e8f29408759b9a7fc06ccf1936180ccfb897a78f335d3cc678702a08ec
title: Add Authenticated Site.com Pages to Community Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_communities_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e895f16ff0bfa49b05ddf6ef0fb02b267e4d0d545e86d1ba4ba8b0ebb33c09f5
description: After you create a private Site.com page, you can add the page to a tab in your community.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Add Authenticated Site.com Pages to Community Tabs

After you create a private Site.com page, you can add the page to a tab in your community.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d135540e74">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d135540e74 ">To build, edit, and manage a community’s Site.com custom
              pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d135540e74 ">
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

In this case, you need to create a web tab that points to your Site.com page.

1. In the Properties pane for your page, select Show Salesforce Header.
    
    Selecting this option ensures that you see tabs in your community.
2. Enter the tab name as it must appear on the tab in your community.
    
    The web tab you create must have the same name.
3. [Determine the correct URL for the page](https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_url.htm&release=264.0.0&type=5 "Determine a Site.com page’s URL to let your users access it directly, make it the home page for your community, and more.").
    
    The URL must be in the following format https://MyDomainName.my.site.com/mycommunity/s/<pagename>, where pagename matches the name of your page.
4. From Setup, enter Tabs in the Quick Find box, then select **Tabs**.
5. In Web Tabs, click **New** and enter the name of the tab as it appears in the Tab Name field in your page properties.
6. On the Step 3 screen, paste the URL you created in the Button or Link URL text box.
7. Return to the Create Community wizard and add the new tab to your community.

To preview the private page in your community, you must publish your Site.com site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

You can’t publish your site from the sandbox.

#### See Also

- [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)
- [Create Web Tabs](https://help.salesforce.com/s/articleView?id=platform.creating_web_tabs.htm&release=264.0.0&type=5 "Build web tabs so that your users can use your web applications or other websites from within the application.")