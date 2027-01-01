---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8465e69a457f5fe835a1a05f7993e2437e90f13a0993e4007364de0c3347a17
title: Einstein Content Testing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_einstein_content_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f977b147c00576abec925d843647d9079791a9a4135e6d282b50b8a2eb8c8673
description: To optimize engagement, quickly test images in Einstein Content Testing. For more complex personalized targeting, use Einstein Content Selection, which includes fatigue rules and targeted content based on user preferences.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Content Testing

To optimize engagement, quickly test images in Einstein Content Testing. For more complex personalized targeting, use Einstein Content Selection, which includes fatigue rules and targeted content based on user preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Corporate</strong>, and <strong>Enterprise</strong> Editions</td></tr></tbody></table>

Content Testing consumes Einstein Content Selection Impressions, which is a type of super message. Images are selected in real time, so super messages are consumed only when an email open event is received. For more information, see [Multipliers for Marketing Cloud Engagement](https://www.salesforce.com/marketing/sms-ratio-updates/) and [Marketing Cloud Engagement Data Usage Types](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_data_usage.htm&language=en_US).

With automated testing, Einstein runs a multi-armed bandit test that balances optimization of winning content with open-time experimentation for the duration of the test. The winning content can be dynamic, and is defined as content with the highest click-to-open rate at the time an open event is received. Winning content is selected more often than the remaining experimental content. This experiment type is intended for continual self-regulation, although you can opt to select a winner so that all subsequent opens receive the same content. The automated test is best for longer-duration sends, such as a long-running journey or a send that’s managed by Einstein Send Time Optimization, or when you don’t want to self-manage the experiment. See the [model card](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_ecs_model_card.htm&language=en_US) for more details.

The manual approach equally distributes content until a winner is determined. You can either identify a winner manually after reviewing the results or have the winner determined after a certain number of clicks is reached. If you want the winner to be determined, the content with the highest click-to-open rate is selected when the click threshold is reached. Manual tests work well when you’re experimenting with a test audience and the winner determines which content to include in subsequent large batch sends. Manual testing is also useful when experimenting for a long-running journey and if you want more control when a winner is determined.

- **[Create a Content Test](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection_test_content_before_sending.htm&release=264.0.0&type=5)**  
    Use Einstein Content Testing to compare up to 32 images to determine what works best. You can create automated tests or manual A/B/n tests. You can also access previous tests on the Content Test page. Draft, completed, and archived tests aren’t available.
- **[Delete a Content Test Draft](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection_delete_content_test.htm&release=264.0.0&type=5)**  
    When a test draft is no longer needed, you can delete it.
- **[Stop a Content Test](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_stop_content_test.htm&release=264.0.0&type=5)**  
    You can stop a manual or automated content test at any time. For example, you might want to stop a manual test after you’ve received engagement data on a few thousand opens. Generally, you don’t need to stop an automated test unless you want to override the continual testing portion and ensure that all images are optimized to a single asset.
- **[Archive a Content Test](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection_archive_content_test.htm&release=264.0.0&type=5)**  
    Clean up your list of content tests by archiving tests that are no longer relevant.
- **[View Content Test Performance](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_view_content_test_performance.htm&release=264.0.0&type=5)**  
    To increase your subscriber interactions, use the performance results data to review the click rate and open rate and guide your messaging.