---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2bd4c762eefb7235681af57bfb13598d57337e28c87c84cab6960edb673e5db
title: Test Syndication Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/feeds_bind_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.feeds_bind_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 438e345df1d9420ffe5a0768c99645253e190239fe6957dd6107de3e697ea4c6
description: Before you enable a feed for customers, test the feed definition.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Test Syndication Feeds

Before you enable a feed for customers, test the feed definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d50170e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50170e72 ">Create, edit, or delete a feed definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50170e72 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50170e72 ">Subscribe to a feed</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50170e72 ">No special user permission required</td>

          </tr>
        </tbody>
      </table>

1. After you create a feed, from Setup, in the Quick Find box, enter Sites, and then select **Sites**.
2. Click the site for which you've defined the feed.
    
    Alternatively, you can navigate to the feed detail page any number of ways, including clicking the feed name from the site detail page.
3. Click **Preview** for the feed you wish to test.
4. If one or more bind variables have been used in the feed, a dialog appears. Enter a test value for each bind variable.
5. A dialog appears allowing you to create a bookmark for the feed with the bind variable values you specified. You can save the bookmark, or cancel the dialog.
6. The values returned by your feed are displayed. Verify that the results are what you expected.

#### See Also

- [About Syndication Feeds](https://help.salesforce.com/s/articleView?id=platform.feeds_overview.htm&release=264.0.0&type=5 "Syndication feeds give users the ability to subscribe to changes within Salesforce Sites and receive updates in external news readers. Simply by defining a SOQL query and mapping, you can syndicate changes to public data to your end users. You can create one or more syndication feeds for your organization's public sites or any Visualforce page. The syndication feed displays the records specified by a SOQL query. Users can subscribe to the feed and view the feed when they visit the site or page.")
- [View Syndication Feeds](https://help.salesforce.com/s/articleView?id=platform.feeds_viewing.htm&release=264.0.0&type=5 "View the syndication feed definition, including what records are returned, and which data from the records is displayed.")