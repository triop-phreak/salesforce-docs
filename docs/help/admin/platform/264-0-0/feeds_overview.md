---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0941dc0d75aa22c30aa246bf06ba954cffe7036305c2a32bee4a3417c04ac20d
title: About Syndication Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/feeds_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.feeds_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73e31627cb520c59b3f4dfa145109f7593d8f9eba593803899de76f6db734685
description: Syndication feeds give users the ability to subscribe to changes within Salesforce Sites and receive updates in external news readers. Simply by defining a SOQL query and mapping, you can syndicate changes to public data to your end users. You can create one or more syndication feeds for your organization's public sites or any Visualforce page. The syndication feed displays the records specified by a SOQL query. Users can subscribe to the feed and view the feed when they visit the site or page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# About Syndication Feeds

Syndication feeds give users the ability to subscribe to changes within Salesforce Sites and receive updates in external news readers. Simply by defining a SOQL query and mapping, you can syndicate changes to public data to your end users. You can create one or more syndication feeds for your organization's public sites or any Visualforce page. The syndication feed displays the records specified by a SOQL query. Users can subscribe to the feed and view the feed when they visit the site or page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61333e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61333e70 ">Create, edit, or delete a feed definition:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61333e70 ">Modify All Data</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61333e70 ">Subscribe to a feed</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61333e70 ">No special user permission required</td>

        </tr>
      </tbody>
    </table>

## Validating Feeds Security

When a user subscribes to a feed, the information is run in a guest user context. You must ensure the guest user has access to all and only the records appropriate for a guest use before defining any queries.

To validate feeds security:

- Edit the public access setting for the site to make sure the guest user has the correct object permissions and field-level security settings.
- Create sharing rules to control what records the guest user has access to.

After adjusting public access and field-level security settings to ensure the objects you wish to include in a feed are available to the guest user, perform any of these feeds-related tasks.

- To create a feed, click **New**.
- To view the definition of an existing feed, click the feed name.
- To edit an existing feed, click **Edit**.
- To delete an existing feed, click **Delete**.
- To test the validity of a feed, click **Run Test**. If any errors exist in the query definition or mapping, error messages are displayed.

#### See Also

- [View Syndication Feeds](https://help.salesforce.com/s/articleView?id=platform.feeds_viewing.htm&release=264.0.0&type=5 "View the syndication feed definition, including what records are returned, and which data from the records is displayed.")
- [Test Syndication Feeds](https://help.salesforce.com/s/articleView?id=platform.feeds_bind_test.htm&release=264.0.0&type=5 "Before you enable a feed for customers, test the feed definition.")