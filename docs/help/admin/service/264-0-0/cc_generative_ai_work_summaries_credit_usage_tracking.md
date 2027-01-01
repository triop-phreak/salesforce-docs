---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2db04762dc57273f3a8a2d87d46313f3fa2f52c2312b5ec70da1087e0c19a0d
title: Work Summaries Usage and Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cc_generative_ai_work_summaries_credit_usage_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cc_generative_ai_work_summaries_credit_usage_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abffc798a5d87ad4663b2028b45f4884c2e91f93e3afacb13d76c54e81db4aa
description: Work Summaries charges only for the activity you use. Learn how your service reps interact with Einstein generative AI and track your usage against your subscription allowance.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Work Summaries Usage and Tracking

Work Summaries charges only for the activity you use. Learn how your service reps interact with Einstein generative AI and track your usage against your subscription allowance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

For each Einstein generative AI feature, service rep usage depends on the size of the request and the number of requests. For Work Summaries:

- The request size depends on the length of the customer conversation on the case, so a longer conversation creates a larger request.
- A request is created each time a service rep clicks Get Recommendations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_example.png)

Example

A service rep helps a customer troubleshoot and resolve an issue. The fix requires a replacement part, which the service rep sends to the listed customer address.

Customer: Hello, my charger doesn’t work anymore.

Service Rep: Hello, I can help with that. Did you try plugging in a different device?

Customer: Yes, but it didn’t work. I tried my colleague’s charger and it worked fine, so I think the issue is the charger.

Service Rep: Okay, I see you’re still covered by warranty so we can send a new charger out immediately. Is this the correct address?

123 Example Street?

Customer: Yes, that’s correct.

Service Rep: Great! You’ll receive a confirmation email with tracking information shortly. Is there anything else I can help with?

Customer: No, thank you!

After the chat ends, the service rep click Gets Recommendations one time and the conversation is sent to Einstein AI. A Summary, Issue, and Resolution are returned.

Summary: The customer’s charger was broken and replaced.

Issue: The charger doesn’t work with the customer’s device. Another charger worked.

Resolution: The warranty covers a replacement charger. The service rep confirmed and sent a new one to the customer’s address.

Because the service rep clicked the Get Recommendations button one time, only the length of the conversation impacts usage. Suppose the customer raised another issue and continued the conversation.

Customer: I can’t find my tracking number- can you send it to me here?

Service Rep: Yes it’s 12345678910. The replacement charger should be delivered in 2 days.

Customer: Great, thanks!

Since this conversation is longer the request to Einstein becomes larger. As the size of the request sent to Einstein increases, so does the amount of usage.

Only orgs with Work Summaries enabled and service reps with the Work Summaries User perm set contribute to your usage.

To learn more or get updates on your Work Summaries usage, contact your Salesforce Account Executive.