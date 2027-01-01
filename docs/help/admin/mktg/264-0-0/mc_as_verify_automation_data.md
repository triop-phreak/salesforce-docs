---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1279236e4fcfaefe2a6851a7295acaee38d2a0ef1cf338be7dec33d32f4a56a
title: Verify Automation Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_verify_automation_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_verify_automation_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fec03c7a268d858ae1131a55f3ecc41b49e539d96eeea575d2f9d080bb72cbaf
description: Verify the data your automation uses in Automation Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Verify Automation Data

Verify the data your automation uses in Automation Studio.

To verify that records in a data extension in an automation meet your expectation, set up a verification activity. The activity analyzes target data extensions populated by the automation's activities or another source, then triggers actions based on user-defined conditions.

1. Drag the verification activity into an automation step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note You can add more than one verification activity in a single step, but not in the same step as any other type of activity.
2. Click **Configure**.
3. Select the target data extension to verify. Data extensions populated by activities in the automation appear by default.
    
    1. To select from a larger set, choose **All**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip If you do not see the data extension that you expect, save the automation and retry.
4. Click **Next**.
5. Set the conditions that the verification activity monitors.
    
    ![Set conditions and configure the activity to stop or notify when they are not met.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_as_Unconfigured_Verification_Activity.png)
6. Choose the action the automation takes when the target data extension meets the conditions you set.
    1. To receive an email when verification conditions are met, specify the email addresses that receive the notification.
    2. If necessary, add a note to explain the condition that was met, or any other information you want to include in the notification to aid in troubleshooting.
7. Complete activity setup.

The automation's Activity Run Log logs the verification activity's outcome.