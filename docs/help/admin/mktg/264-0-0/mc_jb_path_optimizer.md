---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67a97ea1a1acfb4e201d8f71e38164cd0b6f928739fccfd943e7e3c876390ab3
title: Path Optimizer Test Activity in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_path_optimizer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_path_optimizer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2622fd6d4c37923b1cf35c8df529cb498fb5ddc959d43cdb501de581f17d904f
description: The Path Optimizer activity enables you to test up to 10 variations of a journey path to determine which path performs best. Use a sample from your contacts to test multiple versions of messages, wait times, channels, and message frequencies during an active journey. You can let Journey Builder pick the winner automatically based on email metrics such as opens, clicks, or unsubscribes. Or you can manually choose a winner at any time based on metrics tracked inside or outside Marketing Cloud Engagement. The remaining contacts take the winning journey path.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Path Optimizer Test Activity in Journey Builder

The Path Optimizer activity enables you to test up to 10 variations of a journey path to determine which path performs best. Use a sample from your contacts to test multiple versions of messages, wait times, channels, and message frequencies during an active journey. You can let Journey Builder pick the winner automatically based on email metrics such as opens, clicks, or unsubscribes. Or you can manually choose a winner at any time based on metrics tracked inside or outside Marketing Cloud Engagement. The remaining contacts take the winning journey path.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example Nonprofit Organization

A museum has an existing journey used to drive engagement and membership renewals. The museum’s membership relationship manager decides to test three aspects of the journey. In the first Path Optimizer test, they set up a two-path test for its first email to determine which email subject line drives the highest numbers of clicks on the member benefits link. For the second email, they include another Path Optimizer test that breaks the audience into three paths. They use this test to test which cadence and message content result in the highest open rate. The final Path Optimizer test divides the journey into two paths, with one path adding in an SMS message reminder to Renew Membership Now. They manually select the winner based on which path results in the most renewals.

- **[Configure a Path Optimizer Test Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_path_optimizer_test_activity.htm&release=264.0.0&type=5)**  
    Follow these steps to configure the Path Optimizer Test activity in Journey Builder.