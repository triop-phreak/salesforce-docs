---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48ec04c3178f0f3f498b0836d605e62b03b22131d2c8d12201f6d57cddd4730f
title: Verification Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_verification_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_verification_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c951acd6e361624381f875d39c0359f2ef588e9c6d5a2e917d541d64a5bbb136
description: Avoid unintended outcomes by verifying the data used in an Automation Studio automation.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Verification Activity

Avoid unintended outcomes by verifying the data used in an Automation Studio automation.

Use the Verification activity to avoid unintended automation outcomes. The activity lets you select a target data extension in your automation and evaluate the target data extension for conditions you set.

When the activity detects the conditions you set are met, the activity can stop the automation or send you an email notification or both, depending on the actions you define. If you choose to receive a notification when the conditions are met, you can opt to include a note in the email to provide more context for investigation or troubleshooting.

![The activity includes a panel highlighting the condition and outcome.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_FIT_statement_resized.png)

Hover over the Verification activity icon in the automation's Run Log to view the latest run's results. These results give greater confidence that data used in subsequent activities in the automation is what you intend.

![The rules step lets users set conditions, choose to stop the automation, and configure notifications.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_Verification_Rules_resized.png)

## Considerations

- The Verification activity can only be used in an automation and cannot be reused across multiple automations. Configuring the activity outside an automation is not supported.
- You can add multiple Verification activities in a single step. However, Verification activities cannot be placed in the same step as any other type of activity.
- The activity shows target data extensions of activities in the automation first by default, but you can use the activity to find and verify any data extension.

- **[Verification Activity Example](https://help.salesforce.com/s/articleView?id=mktg.mc_as_verification_activity_example.htm&release=264.0.0&type=5)**  
    This example shows how to verify the data your automation uses in Automation Studio.
- **[Verify Automation Data](https://help.salesforce.com/s/articleView?id=mktg.mc_as_verify_automation_data.htm&release=264.0.0&type=5)**  
    Verify the data your automation uses in Automation Studio.