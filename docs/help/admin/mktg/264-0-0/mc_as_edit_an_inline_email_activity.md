---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f6b80cd122a361f1a81531b82b38b911e6588298acf35e5c83d8b5a99755bb4
title: Edit an Inline Email Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_edit_an_inline_email_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_edit_an_inline_email_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eeb97168559214d60d200190ba010d6c5d7563c69a0bcac1b0683f2de18199da
description: You cannot edit Send Email activities that were created with classic email editor inside an automation, but you can replace them. After replacing the email send definition, you can edit it within an automation.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Edit an Inline Email Activity

You cannot edit Send Email activities that were created with classic email editor inside an automation, but you can replace them. After replacing the email send definition, you can edit it within an automation.

Configuring the Send Email activity creates a send definition that can be used in one or more automations. To edit an email send definition that was created with the classic email editor, replace the email send definition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Email send definitions created with classic Email Studio within an automation continue to send as intended. To edit them, replace them using these steps.

1. Hover over the Send Email activity in an automation.
2. Click **Replace**.
3. Locate the same email by name or external key.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip To locate the email, search for the email by name or use sorting options.
4. Open the Send Email activity and save it. This action updates the email send definition so it is editable.
5. To edit the email after replacing it, hover over the Send Email activity, then click **Edit**.
    
    The activity can be edited within an automation’s workflow.