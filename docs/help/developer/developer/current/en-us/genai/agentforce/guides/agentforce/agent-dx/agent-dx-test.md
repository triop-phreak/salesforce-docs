---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b4de369c3f82eff3d69918feebf67b87c59efd96664903e5e86b3dd5bea0bc9
title: Test an Agent with Agentforce DX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-test.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-test.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb721470923ec964e0f5e5ebb3fa4e45a1015bc8af63aabc099eb8615b020ef7
products:
  - Agentforce
---
# Test an Agent with Agentforce DX

**warning:** This section describes the legacy process for testing Agentforce agents, or the pro-code equivalent to using the [Legacy Agentforce Testing Center in Setup](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_setup_tests.htm&type=5). It doesn't apply to the new agent testing process, or the pro-code equivalent to the [New Testing Center in Agentforce Studio (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&type=5). That documentation will be released soon.

Testing an agent entails sending it questions, statements, or commands (_utterances_) and then making sure that the agent behaves as you expected when it responds.

## Flow of Pro-Code Agent Testing

Using Agentforce DX to test an agent is the pro-code equivalent of using the [Agentforce Testing Center UI](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&type=5) in your development org. As with any software development, testing an agent is an iterative process. Here’s the general flow, and later sections of this guide go into details about some steps.

- [Generate a test spec](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-test-spec.md) for your agent with the `agent generate test-spec` CLI command. A test spec is a local YAML file that describes one or more test cases for your agent.
- [Customize the generated YAML test spec file.](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-test-customize.md) Add more testing items to the test spec file, such as setting context variables and including out-of-the-box metrics in the test output.
- [Create the agent test in your development org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-test-create.md) with the `agent test create` command, passing it the test spec file. This command also automatically syncs the associated metadata back to your DX project.
- [Run the agent tests in your development org](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-test-run.md) and view the results with the `agent test run` command. You can also use the VS Code agent testing panel to view and run the tests.
- If your tests all pass, then you’re all set! But if tests fail, use the [VS Code Agent Preview pane or the `agent preview` CLI command](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-nga-preview.md) to chat with the agent and test the utterances and responses in a conversational way. When using VS Code Agent Preview, you can also easily invoke the Apex Replay Debugger to debug Apex classes that implement actions. Then use all the information you gathered to fine-tune your agent instructions, actions, or subagents.
- Iterate as needed over the preceding steps until you've perfected your set of agent tests. Then use the test results to update your agent to work correctly.
- Add the tests to a continuous integration (CI) system to make sure that your agent continues to work correctly in the future.

## See Also

- [_Salesforce CLI Command Reference_: agent Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_agent_commands_unified.htm)
- [_Salesforce Extensions for Visual Studio Code_](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide)
- [_Salesforce Help_: Agentforce Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm&type=5)
- [Testing API Developer Guide](https://developer.salesforce.com/docs/ai/agentforce/testing-api/testing-api.md)
