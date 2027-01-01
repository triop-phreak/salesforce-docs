---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed051b01e0671e8acd086cd42281db8df7ddd37598ece949528df65692d6c887
title: Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9a38a1f4df79e0ad1032371ec1199505872cd2843c90e0634205cf73e931297
description: Page layouts control the layout and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on object record pages. They also help determine which fields are visible, read only, and required. Use page layouts to customize the content of record pages for your users.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Page Layouts

Page layouts control the layout and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on object record pages. They also help determine which fields are visible, read only, and required. Use page layouts to customize the content of record pages for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Page layouts available in: all editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Creation and deletion of page layouts available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Page layouts can include s-controls and Visualforce pages that are rendered within a field section when the page displays. You can control the size of the s-controls and Visualforce pages, and determine whether a label and scroll bars display.

Salesforce has two drag-and-drop tools for editing page layouts: the original page layout editor and an enhanced page layout editor. The enhanced page layout editor is enabled by default, and provides all the functionality of the original editor, as well as additional functionality and an easier-to-use interface.

You can enable the original page layout editor in the User Interface settings. Your Salesforce org can use only one page layout editor at a time.

From within a page layout, you can access a mini page layout. The mini page layout defines the hover details that display when you mouse over a field on an object’s detail page in the Agent console or in the Recent Items section of the sidebar in Salesforce Classic.

Salesforce automatically creates a default page layout when you create a custom object. If you don’t use any page layout with your custom object, you can still interact with it by using the Lightning Platform API to manage custom data or build a custom user interface.

- **[Create Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&release=264.0.0&type=5)**  
    With the enhanced page layout editor, you can tailor record page layouts to the needs of your users.
- **[The Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd.htm&release=264.0.0&type=5)**  
    The enhanced page layout editor is a tool for customizing your page layouts in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal. The enhanced page layout editor has all the functionality of the original page layout editor, but has more features and an easier-to-use interface.
- **[Assign Page Layouts to Profiles or Record Types](https://help.salesforce.com/s/articleView?id=platform.layouts_assigning.htm&release=264.0.0&type=5)**  
    After defining page layouts, assign which page layouts users see. A user’s profile determines which page layout he or she sees. In addition, if your organization is using record types for a particular object, the combination of the user’s profile and the record type determine which page layout is displayed when a user views records for that object.
- **[Edit Multi-Line Layouts for Opportunity Products](https://help.salesforce.com/s/articleView?id=platform.layouts_opp_product_multiline.htm&release=264.0.0&type=5)**  
    Customize the columns that display when users add or edit items in the Products related list of an opportunity detail page.
- **[Configure Fields on Multi-Line Layouts for Opportunity Products](https://help.salesforce.com/s/articleView?id=platform.layouts_opp_product_multiline_fields.htm&release=264.0.0&type=5)**  
    Before you can add a field to the Opportunity Product multi-line layout, the field must be visible on the Opportunity Product page layout. You make the field visible via the Product related list on an Opportunity object page layout.
- **[Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&release=264.0.0&type=5)**  
    You can customize related lists on record detail pages in Salesforce and the Salesforce Customer Portal. Configure elements such as the buttons and columns, the column order, and the record sort order.
- **[Customize Standard and Custom Buttons on Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customizing_detail_page_buttons.htm&release=264.0.0&type=5)**  
    When customizing page layouts, you can control which standard and custom buttons are displayed and the order in which the custom buttons appear.
- **[How Page Layout Elements Display in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.layouts_in_lex.htm&release=264.0.0&type=5)**  
    When you change your page layouts in Salesforce Classic, it can impact the content shown on object record pages in Lightning Experience. However, in Lightning Experience, the page elements look different, and some features are not supported.
- **[Page Layout Tips](https://help.salesforce.com/s/articleView?id=platform.layouts_tips.htm&release=264.0.0&type=5)**  
    Here are a few tips to keep your page layouts organized and easy to use.
- **[Page Layout Considerations](https://help.salesforce.com/s/articleView?id=platform.layouts_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when working with page layouts in the enhanced page layout editor.
- **[Page Layout Limitations](https://help.salesforce.com/s/articleView?id=platform.layouts_limitations.htm&release=264.0.0&type=5)**  
    Keep these limitations in mind when working with page layouts in the enhanced page layout editor.
- **[How Page Layouts Work in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=platform.layouts_in_salesforce1.htm&release=264.0.0&type=5)**  
    Use the enhanced page layout editor to customize the layout of an object’s record detail pages, configure actions, and adjust which fields and related lists appear in the Salesforce mobile app.
- **[Manage Mobile Cards in the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customizing_related_content.htm&release=264.0.0&type=5)**  
    Add expanded lookups, components, and Visualforce pages to the Mobile Cards section of your page layout to have them show up as mobile cards in the Salesforce mobile app.
- **[Feed-Based Layouts in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.feed_based_layouts_overview.htm&release=264.0.0&type=5)**  
    Feed-based page layouts make it easier to work with records by providing two separate views: one for the record’s feed, and one for its details, including related lists.
- **[Salesforce Classic Home Tab Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_homepage.htm&release=264.0.0&type=5)**  
    You can customize the Home tab in Salesforce Classic to include components such as sidebar links, a company logo, a dashboard snapshot, or custom components that you create. A dashboard snapshot is a clipping of the top row of a dashboard’s components. Just like other tabs, you can also assign different home page layouts to different users based on profile.
- **[Customize Page Layouts with the Original Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_ple.htm&release=264.0.0&type=5)**  
    Use the original page layout editor to customize page layouts in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal.
- **[Considerations for Using the Original Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_ple_notes.htm&release=264.0.0&type=5)**  
    When working with the Original Page Layout Editor in Salesforce Classic, keep these considerations in mind.

#### See Also

- [Ways to Control User Access to Fields](https://help.salesforce.com/s/articleView?id=platform.customize_layoutoverview.htm&release=264.0.0&type=5 "Use field-level security to control user access to fields. Use page layouts to control the layout and organization of detail and edit pages in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal.")
- [Customize Search Layouts](https://help.salesforce.com/s/articleView?id=ai.customizing_search_layouts.htm&type=5&language=en_US)
- [_Trailhead_: Customize Record Details with Page Layouts](https://trailhead.salesforce.com/content/learn/modules/lex_customization/lex_customization_page_layouts)