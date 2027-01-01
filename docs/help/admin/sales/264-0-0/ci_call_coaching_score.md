---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a28aab49458202a3f0f6ca1f7c2376c3c8067d41f712bbb93cfa94a709b2070
title: Score Video Calls with Call Coaching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_call_coaching_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_call_coaching_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a7116eef5c598f524a112543ae625e316b4e9920a910a00bb141dc6ad537f8e
description: Create call competencies from the Call Coaching page in Salesforce Go. For best results, follow the steps listed in the modals before activation.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Score Video Calls with Call Coaching

Create call competencies from the Call Coaching page in Salesforce Go. For best results, follow the steps listed in the modals before activation.

Prior to scoring video calls with Call Coaching, the following features must be enabled:

- Call Competencies: This can be configured in Setup, from the Coaching Competencies page.
- Momentum or Einstein Conversation Insights: This can be enabled in Setup, from the Momentum page in Salesforce Go; or the General Settings page under Einstein Conversation Insights.
- Einstein Generative AI: This can be enabled in Setup, from the Einstein Generative AI Setup page.

| Available in: Lightning Experience |
| --- |
| Available in **Enterprise**, **Performance**, **Unlimited**, and **Agentforce 1 Sales** Editions with Momentum or Einstein Conversation Insights. |

Configure Coaching Competencies

Make sure the Call Coaching feature is on and Call Competencies are configured prior to using them.

![Coaching Competencies page in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/call_coaching/ci_call_coaching_on.png)

Score Video Calls with an AI Agent

If you have Agentforce for Sales and Call Coaching enabled, video calls are automatically evaluated by an AI agent.

Create Scores Manually from Video Call Record Pages

1. Navigate to a video call record page.
2. Select score and add your feedback.
3. Repeat scoring for all competencies.
4. Click **Submit**.