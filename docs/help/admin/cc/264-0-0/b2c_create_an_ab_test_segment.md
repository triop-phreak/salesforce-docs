---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44bfb548337ac96421af23c8ec7c67f959f25b724a801cbdbdbd41394741675f
title: Configure A/B Test Segments for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_an_ab_test_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb7e7b6d1038af52c30a3eed8115547a1359cc364b2c97171cde0011f8dc9310
description: After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure A/B Test Segments for B2C Commerce

After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you configure segments, create an A/B test. See [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.").

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Online Marketing** | **A/B Tests**.
2. On the A/B testing list page, click the ID of a test, and then click the **Segments** tab.
    
    If you just saved the test, you're already on its page. The **Segments** tab appears after you save.
3. Select **New Test Segment**, and complete the fields.
    
    - **Test Segment ID**—Salesforce B2C Commerce API, imports, and exports can access this ID.
    - **Description**—(Optional) describe the test segment. The B2C Commerce API doesn't provide this description, and B2C Commerce doesn't localize it because it's for internal use only.
    - **Allocation**—determines the percentage distribution of participants among the test segments, including the control group. A test can have up to five segments: one control group and up to four user-defined segments. For more about segments, see [A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_segments.htm&release=264.0.0&type=5 "A test segment is a group of A/B test participants who see a specific storefront experience in B2C Commerce. Each test has a control group that sees the unchanged storefront and up to four other test segments that see changes such as different promotions, slot content, or sorting rules.").
4. Click **Save**.
    
    The new test segment appears in the list of test segments on the **Segments** tab.
5. To open the segment, click the down arrow next to it.
    
    Five test experiences are available for each segment, each with its own tab.
    
    - Promotions
    - Slot Configurations
    - Sorting Rules
    - Keyword Search Sorting Rules
    - Search Preferences
    
    For the effect each experience has on participants, see [A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_segments.htm&release=264.0.0&type=5 "A test segment is a group of A/B test participants who see a specific storefront experience in B2C Commerce. Each test has a control group that sees the unchanged storefront and up to four other test segments that see changes such as different promotions, slot content, or sorting rules.").
6. Click **Edit**.
7. Configure one or more experiences for the segment. On each tab, click the add button, select the check box for each item to include, and click **Save**.
    
    On the **Sorting Rules** tab, the sorting rules you select replace the default sorting rules for the categories you choose. To also let test participants choose a sorting rule from the storefront sort menu, create a storefront sorting option for that rule and select **AB Test Only**. The option then appears only to shoppers in A/B tests. See [Create Storefront Sorting Options](https://help.salesforce.com/s/articleView?id=cc.b2c_storefront_sorting_options.htm&release=264.0.0&type=5 "B2C Commerce storefront sorting options are sorting rules that customers can apply to their search results. For example, if they want to reorder search results in terms of price, brand name, or release date.").
    
    On the **Promotions** tab, if you choose multiple promotions, enter a rank for each promotion. For information about how rank determines which promotion applies, see [A/B Test Rank Precedence for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_rank_precedence.htm&release=264.0.0&type=5 "When multiple promotions apply at the same time, B2C Commerce uses rank to decide which takes precedence. Promotions in an A/B test segment always outrank promotions outside the test. Within a test, promotions apply from lowest rank value to highest, and promotions with no rank (NONE) apply last.").
8. (Optional) To configure custom scripting beyond what's available in Business Manager, in the General Information area of the segment, turn on **Custom Template Scripting**.
    
    To learn more about custom scripting, see [Custom A/B Testing and Caching for Developers in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_for_developers.htm&release=264.0.0&type=5 "To use more than promotions, sorting rules, and slots to create a unique A/B testing user experience, use the Salesforce B2C Commerce APIs. Configure page caching so that A/B test experiences display correctly.").

To review the segment, preview the test segment on a storefront. See [Preview an A/B Test in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_an_ab_test.htm&release=264.0.0&type=5 "Use the storefront site preview controls to preview and test different test segments of A/B tests. When you preview an A/B test, B2C Commerce enables the related promotions, discounts, slots, and sorting rules for that test segment.").

#### See Also

- [Preview an A/B Test in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_an_ab_test.htm&release=264.0.0&type=5 "Use the storefront site preview controls to preview and test different test segments of A/B tests. When you preview an A/B test, B2C Commerce enables the related promotions, discounts, slots, and sorting rules for that test segment.")
- [Create an A/B Test for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_an_ab_test.htm&release=264.0.0&type=5 "Create an A/B test to compare storefront experiences across groups of shoppers. Set the participation trigger, expiration, key metrics, schedule, and qualifying customer groups, and then configure test segments.")