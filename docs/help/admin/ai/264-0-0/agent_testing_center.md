---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c385bec92a8ef37e3c446a91ed254a4c5089268c7d2fb77eb62438adfa416dda
title: Agentforce Testing Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_testing_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b75369b8bda2bbf818e38bf516a03eb73b893c28757b739b53b0148c3df075d
description: Build confidence in your AI agents and deliver seamless, effective interactions with thorough testing. Easily generate custom test scenarios and leverage our expert evaluation tools to assess response accuracy, conversation quality, subagent recognition, action execution, and knowledge retrieval. Identify issues early and fine-tune your agent’s behavior with precision.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Testing Center

Build confidence in your AI agents and deliver seamless, effective interactions with thorough testing. Easily generate custom test scenarios and leverage our expert evaluation tools to assess response accuracy, conversation quality, subagent recognition, action execution, and knowledge retrieval. Identify issues early and fine-tune your agent’s behavior with precision.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important

- Testing agents can modify CRM data. To avoid issues, be sure to use Testing Center only in your sandbox environment.

With Testing Center, you can quickly generate test cases from your agent’s core subagents and actions, create Q&A style tests from your knowledge content, or upload custom scenarios tailored to your specific needs. Because AI agents are non-deterministic, it's essential to test them across a wide range of scenarios to ensure consistent and accurate performance.

Testing Center supports large-scale batch testing through a range of evaluations. These include response accuracy, subagent and action validation, and key quality metrics such as completeness, coherence, conciseness, latency, and instruction adherence. By surfacing patterns and edge cases often missed in smaller-scale testing, you’ll get a fuller picture of your agent’s performance. With these insights, you can close performance gaps, refine subagent instructions, and continuously improve your AI agent’s responses.

Watch the [Test an AI Agent in Agentforce Testing Center (English only)](https://salesforce.vidyard.com/watch/UAtqTg67xRFS6jeAuZHt8w) video to learn how to batch test large numbers of scenarios before deploying your AI agent to production.

[](https://salesforce.vidyard.com/watch/UAtqTg67xRFS6jeAuZHt8w)

[![Test an AI Agent in Agentforce Testing Center video, which demonstrates a no-code batch testing workflow for AI agents in Agentforce.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/video_thumbnail_testing_center.png)](https://salesforce.vidyard.com/watch/UAtqTg67xRFS6jeAuZHt8w)

[](https://salesforce.vidyard.com/watch/UAtqTg67xRFS6jeAuZHt8w)

- **[Set Up and Run Tests in Agentforce Studio (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&release=264.0.0&type=5)**  
    Use Testing Center in Agentforce Studio (Beta) to test AI agents or prompt templates at scale. Test agents by simulating conversations across many scenarios at once. Or, test prompt templates by running batch evaluations across many inputs. Apply scorers to quickly evaluate responses and identify quality issues.
- **[Set Up and Run Tests in Setup (Legacy)](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_setup_tests.htm&release=264.0.0&type=5)**  
    Efficiently validate your agent’s performance at scale, whether you want to fast-track testing with AI-generated scenarios or manually craft and upload your own. You can generate realistic test cases for specific subagents and actions, or data linked through the Agentforce Data Library.
- **[Use Test Results](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_use_test_results.htm&release=264.0.0&type=5)**  
    After a test run completes, review evaluation scores to identify where your agent or prompt template is falling short. Understand what each scorer measures, how scores are calculated, and what to do when results are low .
- **[Considerations for Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_considerations.htm&release=264.0.0&type=5)**  
    To use Testing Center, consider supported functionality, usage, limitations and allowances, limits, and other issues.

#### See Also

- [_Trailhead_: Agentforce Testing Tools and Strategies](https://trailhead.salesforce.com/en/content/learn/modules/agentforce-testing-tools-and-strategies)
- [_Trailhead_: Agentforce Testing Center](https://trailhead.salesforce.com/en/content/learn/modules/agentforce-agent-testing)
- [Agentforce Testing Center Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_considerations.htm&release=264.0.0&type=5 "To use Testing Center, consider supported functionality, usage, limitations and allowances, limits, and other issues.")