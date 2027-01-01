---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d801fd82444b7807e2e94b9dad81aa464c946c66161f912e2d6b610b33bb3788
title: Before You Configure Amazon Connect for Real-time Streaming
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_voice_realtime_streaming_before_you_begin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_before_you_begin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83798137eee2921ea3160bf71cb99639e7418ad9bd792a5795d268fe28acfba2
description: Complete these prerequisites before you configure Amazon Connect to hand off a call to Agentforce Voice.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Before You Configure Amazon Connect for Real-time Streaming

Complete these prerequisites before you configure Amazon Connect to hand off a call to Agentforce Voice.

1. Verify that your Amazon Connect instance uses the Connect Customer plan, not Amazon Connect Customer Basic.
    
    To change the plan from **Amazon Connect Customer Basic** to **Amazon Connect Customer**, in the AWS console, go to **Connect Customer**, select the instance, click Customer in the left pane, and then click **Change**. This change updates your pricing.
2. Verify that you have access to these AWS tools.
    
    - `awscurl`. Use `awscurl` to create the A2A application and the AI agent.
    - AWS Command Line Interface (CLI). The AWS CLI doesn’t include the request fields for some `awscurl` calls needed to set up Amazon Connect.
3. To turn on Connect Unlimited AI and get the required roles to set up Amazon bots, in the Flows tab in Amazon Connect, select **Enable Lex Bot Management in Amazon Connect**.
    
    ![Enable Lex Bot Management in Amazon Connect](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/websocket_amazon_lex_bot_mgmt.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip Save the output from every command that you run because some outputs are used as inputs for subsequent steps.

Next, [Configure AWS Access](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_realtime_streaming_aws_access.htm&release=264.0.0&type=5 "Confirm that your Amazon account can create resources for Agentforce Voice with Real-Time Streaming. Configure settings using your root user account or grant the required permissions to an IAM user or role.").