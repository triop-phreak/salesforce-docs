---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 896a8ff5a3cedda401d82ea3f7000b8427a3e69671becdffcdbc5e3852189a55
title: Use LWC Testing MCP Tools (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/mcp/mcp-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/mcp-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c4882eda63a2cb716641fd3cac183d653cf88edf864758bba759c695827d5af
products:
  - Salesforce Platform
---
# Use LWC Testing MCP Tools (Beta)

The LWC testing MCP tools enhances your testing experience by providing helpful guidance and testing best practices. These MCP tools are superseded by [the `experience-lwc-test` skill](https://developer.salesforce.com/docs/platform/lwc/afv/afv-lwc-skills.md).

**note:** MCP Tools for LWC is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

- `orchestrate_lwc_component_testing` - Provides comprehensive testing workflow and test generation guidance
- `create_lwc_jest_tests` - Generates comprehensive Jest test suites
- `review_lwc_jest_tests` - Reviews and validates Jest test implementations
- `run_lwc_accessibility_jest_tests` - Provides accessibility testing utilities and Jest integration for LWC
- `guide_utam_generation` - Provides UI Test Automation Model (UTAM) Page Object generation guidelines and best practices.

To use these tools, pass the `--toolsets` flag as part of the `args` property of your MCP configuration file and specify `lwc-experts`. See [Use DX MCP Tools for LWC](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-intro.md) for configuration details.

**important:** When working with these tools using Agentforce Vibes Extension, you must enable the `a4d-general-rules-no-edit.md` and `a4d-lwc-rules-no-edit.md` global rules. The `a4d-general-rules-no-edit.md` rule is enabled by default. For more information on configuring rules in Agentforce Vibes, see [Agentforce Rules](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-rules.html) in the _Agentforce Vibes Extension Developer Guide_.


Here are some possible prompts that invoke the LWC testing MCP tools.

## Component Testing Workflow (`orchestrate_lwc_component_testing`)

Ask about testing workflow for accessibility, Jest tests, and more.

- Create a test plan covering render states, user events, wires, and errors.
- Add accessibility tests and guidance on interpreting failures.
- Generate Jest test examples covering wire adapters, Apex mocks, and DOM assertions.

## Generate Jest tests (`create_lwc_jest_tests`)

Ask about generating Jest tests that cover your use cases.

- Generate Jest tests for this component covering load, success, empty, and error states.
- Create tests for this component including user interactions, DOM updates, and wire errors.
- Mock lightning/uiRecordApi (getRecord, getFieldValue) and test events for this component.

## Review Jest tests (`review_lwc_jest_tests`)

Ask about reviewing and validating Jest tests and identifying coverage gaps.

- Validate that tests for this component follow LWC Jest best practices and proper cleanup.
- Review tests for this component and suggest missing cases and mocking improvements.
- Assess tests for this component for async handling and coverage gaps.

## Accessibility and Jest Tests (`run_lwc_accessibility_jest_tests`)

Ask about generating or evaluating accessibility tests for a component.

- Add Jest accessibility tests for this component’s default, error, and interactive states.
- Generate test cases for focus order, ARIA roles, and keyboard navigation.
- Diagnose these failing a11y assertions and propose code/test fixes to pass accessibility checks.

## Generate UTAM Guidelines (`guide_utam_generation`)

Ask about UI Test Automation Model (UTAM) guidelines and best practices for UI-based testing.

- Generate a UTAM JSON page object from my component.
- Analyze this JavaScript file and create a UTAM page object for the HTML snippets.
- Build a UTAM definition for my component using standard CSS selectors.

**note:** The `guide_utam_generation` tool is not yet generally available (NON-GA). To use this tool, specify the `--allow-non-ga-tools` flag in your DX MCP Server configuration.

**See Also**

- [Salesforce DX MCP Server](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm)
- [LWC MCP Tools Reference](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-reference.md)
- [ UI Test Automation Model](https://utam.dev/)
