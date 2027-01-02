---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f986598c70de20a113c9e48b5cdd52af2611d08947c0a9abc2ff94e94a559f0
title: Use DX MCP Tools for LWC (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/mcp/mcp-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/mcp-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8210d4e4088cc41159a7949f825ca343131429b2f070ef7efb2c8f6e160fd4b0
products:
  - Salesforce Platform
---
# Use DX MCP Tools for LWC (Beta)

Salesforce Developer Experience (DX) Model Context Protocol (MCP) tools for LWC provide a powerful set of capabilities for component and app development, enabling advanced code intelligence, context-aware suggestions, and seamless integration with Salesforce metadata. MCP tools help streamline the development workflow, improve productivity, and ensure your code follows best practices.

As of August 2026, MCP tools for LWC are superseded by [LWC skills](https://developer.salesforce.com/docs/platform/lwc/afv/afv-lwc-skills.md).

**note:** MCP Tools for LWC is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

We recommend that you use the MCP tools through [Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-overview.html). Agentforce Vibes is pre-configured with the [Salesforce DX MCP Server (Beta)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm). This setup offers the most integrated and robust experience, including real-time code analysis, context-driven completions, and direct access to Salesforce data models.

For developers using other clients, such as Cursor or VS Code with Copilot, install the [Salesforce DX MCP Server (Beta)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm) to enable the LWC MCP tools.

## Enable the Toolsets

When configuring the DX MCP server and the Agentforce Vibes extension, [several MCP tools are enabled by default](#tool-availability). To enable all the tools in these toolsets, pass in the toolset names (`aura-experts`, `lwc-experts`, and `experts-validation`) using the `--toolsets` flag. As some tools can call other tools in the toolset, enabling all toolsets is recommended if you expect to use these tools for LWC development.

```json
{
  "mcpServers": {
    "Salesforce DX": {
      "command": "npx",
      "args": [
        "-y",
        "@salesforce/mcp@latest",
        "--orgs",
        "DEFAULT_TARGET_ORG",
        "--toolsets",
        "lwc-experts,aura-experts,experts-validation"
      ]
    }
  }
}
```

To specify individual tools, use the `--tools` flag instead.

```json
{
  "mcpServers": {
    "Salesforce DX": {
      "command": "npx",
      "args": [
        "-y",
        "@salesforce/mcp@latest",
        "--orgs",
        "DEFAULT_TARGET_ORG",
        "--tools",
        "guide_figma_to_lwc_conversion,create_lwc_component_from_prd"
      ]
    }
  }
}
```

Some tools are marked NON-GA and are not yet generally available. To use these tools, specify the `--allow-non-ga-tools` flag in your DX MCP Server configuration.

```json
{
  "mcpServers": {
    "Salesforce DX": {
      "command": "npx",
      "args": [
        "-y",
        "@salesforce/mcp@latest",
        "--orgs",
        "DEFAULT_TARGET_ORG",
        "--toolsets",
        "lwc-experts, aura-experts, experts-validation",
        "--allow-non-ga-tools"
      ]
    }
  }
}
```

For more information, see [Install and Configure the Salesforce DX MCP Server (Beta)](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp_server.htm) in the _Salesforce DX Developer Guide_.

**important:** When working with these tools using Agentforce Vibes Extension, you must enable the `a4d-general-rules-no-edit.md` and `a4d-lwc-rules-no-edit.md` global rules. The `a4d-general-rules-no-edit.md` rule is enabled by default. For more information on configuring rules in Agentforce Vibes, see [Agentforce Rules](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-rules.html) in the _Agentforce Vibes Extension Developer Guide_.


## LWC Toolset

The `lwc-experts` toolset provides tools to assist with LWC development, testing, optimization, and best practices.

- [LWC Development Tools](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-lwc.md)
- [LWC Testing Tools](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-testing.md)
- [Lightning Data Service Tools](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-lds.md)
- [Figma to LWC Conversion Tool](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-design.md)
- [SLDS Guideline Tools](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-slds.md)
- [Migration Verification Tools](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-migration.md)
- [LWC Security Tools](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-security.md)

## Aura Toolset

The `aura-experts` toolset provides tools for Aura component analysis, blueprinting, and Aura-to-LWC migration expertise.

- [Aura-to-LWC Migration Tools](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-aura.md)

## LWC Validation Toolset

The `experts-validation` toolset provides tools for validating and scoring LWC components for production readiness across accessibility, security, and other best practices.

- [Validation MCP Tools](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-validate.md)

For other available toolsets, see [Salesforce DX MCP Server](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm).

**note:** MCP Tools for LWC uses generative AI, which can produce inaccurate or harmful responses. The output generated by AI is often nondeterministic. Before using the generated output, review it for accuracy and safety. You assume responsibility for how the outcomes are applied to your organization.

## Tool Availability

When using the MCP tools through the Agentforce Vibes Extension, several tools are enabled by default:

- [guide_lwc_development](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-lwc.md)
- [orchestrate_lwc_component_creation](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-lwc.md)
- [guide_component_accessibility](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-lwc.md)
- [create_lwc_component](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-lwc.md)

For more information, see [Tool Activation in the Salesforce DX MCP Server](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-mcp.html#tool-activation-in-the-salesforce-dx-mcp-server) in the _Agentforce Vibes Extension Dev Guide_.

## LWC and Aura Toolsets Benefits

The LWC and Aura toolsets analyze your Aura components to understand:

- Component structure and hierarchy
- Event handling patterns
- Data binding approaches
- Custom interfaces and dependencies
- Third-party integrations

Using these MCP tools, you can get a detailed migration plan including:

- Dependency analysis and order of conversion
- Risk assessment for complex components
- Time estimates for each component
- Compatibility considerations

With the [orchestrated migration tool](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-aura.md#orchestrated-migration), you can generate modern LWC equivalents from existing Aura sources. Migrated components include:

- Standard LWC component class structure
- Template conversion with proper binding
- CSS with LWC-specific optimizations
- Jest test suites for the new components

**See Also**

- [LWC MCP Tools Reference](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-reference.md)
- [_Salesforce Developers Blog_: Vibe Code Lightning Web Components with Salesforce DX MCP](https://developer.salesforce.com/blogs/2025/10/vibe-code-lightning-web-components-with-salesforce-dx-mcp)
