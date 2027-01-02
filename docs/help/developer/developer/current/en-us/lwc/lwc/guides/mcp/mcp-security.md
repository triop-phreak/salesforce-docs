---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8de6de007d74a25e0b0fda4a1ccbec6b0f30f19a1c4c5dcff4ad81a058df98ae
title: Use the Lightning Web Security (LWS) MCP Tools (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/mcp/mcp-security.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/mcp-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 075b0c19bbc28be4c4ea200c4d5f87cfa0c9b34f9f579bae59e2d9ed7f9ee7b2
products:
  - Salesforce Platform
---
# Use the Lightning Web Security (LWS) MCP Tools (Beta)

The `guide_lws_security` tool analyzes components based on product security and Lightning Web Security Guidelines, helping you identify vulnerabilities and recommend fixes. This MCP tool is superseded by [the `experience-lwc-security-validate` skill](https://developer.salesforce.com/docs/platform/lwc/afv/afv-lwc-skills.md).

**note:** MCP Tools for LWC is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

To use this tool, pass the `--toolsets` flag as part of the `args` property of your MCP configuration file and specify `lwc-experts`. See [Use DX MCP Tools for LWC](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-intro.md) for configuration details.

Here are some possible prompts that invoke the security tool.

## LWS Security Guide (`guide_lws_security`)

Ask about how to align your code with LWC security best practices.

- Analyze this component to flag XSS/DOM injection risks for lwc:dom="manual" and innerHTML. Suggest fixes for this component.
- Generate a secure LWC and Apex checklist for create, read, update, delete operations. Consider field-level security, WITH SHARING, SOQL injection prevention, and input validation.
- Audit the third‑party libraries under Lightning Web Security and CSP, and recommend safe integration patterns.

The tool identifies anti-patterns in the LWC code based on Lightning Web Security best practices, returning an assessment with recommendations for next steps.

**important:** When working with these tools using Agentforce Vibes Extension, you must enable the `a4d-general-rules-no-edit.md` and `a4d-lwc-rules-no-edit.md` global rules. The `a4d-general-rules-no-edit.md` rule is enabled by default. For more information on configuring rules in Agentforce Vibes, see [Agentforce Rules](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-rules.html) in the _Agentforce Vibes Extension Developer Guide_.


**See Also**

- [Salesforce DX MCP Server](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm)
- [LWC MCP Tools Reference](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-reference.md)
- [_Security for Lightning Components Developer Guide_: Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html)
