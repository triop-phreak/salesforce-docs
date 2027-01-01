---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1a7e1dbe7731baa6e28b0d860ea82e8368ee8a5844771ae20cf7a53d6f6f379
title: Create a Content Test
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_einstein_content_selection_test_content_before_sending.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection_test_content_before_sending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9135243eb72b8573155fe1ec47d8ca453a416cbfb15ec585eb5402eaa3ace542
description: Use Einstein Content Testing to compare up to 32 images to determine what works best. You can create automated tests or manual A/B/n tests. You can also access previous tests on the Content Test page. Draft, completed, and archived tests aren’t available.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Content Test

Use Einstein Content Testing to compare up to 32 images to determine what works best. You can create automated tests or manual A/B/n tests. You can also access previous tests on the Content Test page. Draft, completed, and archived tests aren’t available.

See [Einstein Content Testing](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_testing.htm&release=264.0.0&type=5 "To optimize engagement, quickly test images in Einstein Content Testing. For more complex personalized targeting, use Einstein Content Selection, which includes fatigue rules and targeted content based on user preferences.") for information about the difference between automated and manual testing. To personalize contest testing, assign content to placements in your email template. You can also apply rules to your test (see [Einstein Content Block](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_add_einstein_content_selection_content_block.htm&language=en_US)).

1. In Einstein Content Testing, click **Content Test**.
2. Click **New Test**.
3. Name and describe the test so that others can find it.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip Use the description to record what you’re testing, give context to your test results, and let others know why the test was created.
4. Click **Next**.
5. Add or select the files to test, and click **Next**.
6. Select a test mode and set the selection or click total to indicate the test’s duration.
    - To send the content asset that’s winning to more recipients, use [Automated Test distribution test mode](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_testing.htm&release=264.0.0&type=5 "To optimize engagement, quickly test images in Einstein Content Testing. For more complex personalized targeting, use Einstein Content Selection, which includes fatigue rules and targeted content based on user preferences.").
    - To send the same number of messages to recipients of each content asset that you’re testing, use [Manual Control distribution test mode](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_testing.htm&release=264.0.0&type=5 "To optimize engagement, quickly test images in Einstein Content Testing. For more complex personalized targeting, use Einstein Content Selection, which includes fatigue rules and targeted content based on user preferences.") If you select Manual Control distribution test mode, tell Einstein how to determine the winner.
7. Click **Next**.
8. Review your settings.
9. To start testing, publish the test and then create a [Contest Testing Block](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_add_einstein_content_selection_test_block.htm&language=en_US) in Content Builder.

#### See Also

- [Use Einstein-Tested Content in Your Emails](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_add_einstein_content_selection_test_block.htm&language=en_US)