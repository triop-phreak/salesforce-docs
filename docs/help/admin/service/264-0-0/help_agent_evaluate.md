---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3c464c385b889b8cfe4e1f2137bb188bf0f8c142d23448bde27e70948b1ab2b
title: Evaluate Your Help Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/help_agent_evaluate.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.help_agent_evaluate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70cd818cf95f3bfbfca272a3ee9e119f23aa3c2e2f8702e64f981c264d0ca143
description: For a quick functionality check, run test suites that test your agent against AI-generated scenarios. You can run a test suite against different agent versions. To ensure you are evaluating the right version, check the version before you compare results.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Evaluate Your Help Agent

For a quick functionality check, run test suites that test your agent against AI-generated scenarios. You can run a test suite against different agent versions. To ensure you are evaluating the right version, check the version before you compare results.

1. In the Service Console, open Help Agents.
    
    The list of agents displays in the Help Agents tab.
2. To filter the list of agents, select an agent status or search for the agent by name.
3. In the Help Agents tab, click **Evaluations**.
    
    ![The chart and table provide a run history of the selected evaluation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/help_agent/help_agent_evaluation.png)
4. To add a new evaluation:
    1. Click **New Evaluation**.
    2. Click **Basic Evaluation**.
    3. Enter the test name, agent version, and number of test cases.
    4. Click **Run**.
        
        The evaluation begins and can take a few minutes.
5. To re-run a test suite to evaluate how an agent performs over time, select the test suite and click **Re-Run**.