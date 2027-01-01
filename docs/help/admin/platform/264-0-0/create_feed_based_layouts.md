---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2cc9c48eae025e8e921cf171b0de4aaced5adb7663c45df193591364bc0bfdf
title: Create Feed-Based Page Layouts in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/create_feed_based_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.create_feed_based_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 649d5be1c703a5648d5e5c3bea11d3e8dd391870a8a99677bfa950a7e18d078a
description: "Make it easier for your users to work with account, contact, lead, opportunity, custom, and external object records by creating feed-based layouts. These layouts include two separate views: one for the record’s feed and one for its details."
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Feed-Based Page Layouts in Salesforce Classic

Make it easier for your users to work with account, contact, lead, opportunity, custom, and external object records by creating feed-based layouts. These layouts include two separate views: one for the record’s feed and one for its details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74619e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74619e82 ">To create, edit, and delete page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74619e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, ensure that feed tracking is enabled for the object on which you want to create a feed-based layout. To enable feed tracking, from Setup, enter Feed Tracking in the Quick Find box, then select **Feed Tracking**.

1. [Create a new page layout](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&release=264.0.0&type=5 "With the enhanced page layout editor, you can tailor record page layouts to the needs of your users.") and select Feed-Based Layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Only new page layouts can be feed-based; you can’t change an existing standard layout to a feed-based layout.
2. Click **Edit** next to your layout and [use the enhanced page layout editor to configure it](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd.htm&release=264.0.0&type=5 "The enhanced page layout editor is a tool for customizing your page layouts in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal. The enhanced page layout editor has all the functionality of the original page layout editor, but has more features and an easier-to-use interface.").
    
    You can’t configure feed-based layouts with the original page layout editor.
3. On the main page layout editor page, [customize the publisher](https://help.salesforce.com/s/articleView?id=platform.adding_actions_using_ple.htm&release=264.0.0&type=5 "Use the page layout editor to customize which actions show up in Salesforce and in the Salesforce mobile app.") to include the actions you want to make available to users, and add any custom buttons or links.
4. Click **Feed View** in the page layout editor header to customize what appears on the feed page.
    
    You can:
    
    - Enable full-width feed so the feed expands horizontally when users view records in Salesforce console tabs or subtabs.
    - Turn on compact feed so users see a cleaner, more streamlined feed view when working with records in Salesforce console tabs or subtabs.
    - Choose to automatically collapse the publisher when it’s not in use so users can see more of the information below it on the page.
    - Add custom components, which are Visualforce pages with functionality you define.
    - Choose where on the page custom buttons and links and standard components like the Follow button and followers list appear.
    - Hide the standard sidebar.
    - Choose which feed filters are available, and where they appear.
5. [Assign the page layout to user profiles](https://help.salesforce.com/s/articleView?id=platform.layouts_assigning.htm&release=264.0.0&type=5 "After defining page layouts, assign which page layouts users see. A user’s profile determines which page layout he or she sees. In addition, if your organization is using record types for a particular object, the combination of the user’s profile and the record type determine which page layout is displayed when a user views records for that object.").

#### See Also

- [Feed-Based Layouts in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.feed_based_layouts_overview.htm&release=264.0.0&type=5 "Feed-based page layouts make it easier to work with records by providing two separate views: one for the record’s feed, and one for its details, including related lists.")
- [Use Case Feed in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.case_interaction_overview.htm&type=5&language=en_US)
- [Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking_overview.htm&type=5&language=en_US)
- [Enable Feed Updates for Related Records](https://help.salesforce.com/s/articleView?id=platform.enabling_feed_items_for_related_records.htm&type=5&language=en_US)