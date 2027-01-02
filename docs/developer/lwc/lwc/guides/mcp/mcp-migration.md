---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0cd2b09eca60d3f5ee8b19abe6980ad59f269db0e418295586fe91b8f377516
title: Use the Migration Verification Tools (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/mcp/mcp-migration.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/mcp-migration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 653f1ba664f0fc255b912ca81cd6cbc80f7b430e0c5056380f2e2323526c05dd
products:
  - Salesforce Platform
---
# Use the Migration Verification Tools (Beta)

The migration verification tools facilitate and verify the completeness of your Aura-to-LWC and Lightning Out migrations.

**note:** MCP Tools for LWC is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

To use this tool, pass the `--toolsets` flag as part of the `args` property of your MCP configuration file and specify `lwc-experts`. See [Use DX MCP Tools for LWC](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-intro.md) for configuration details.

Here are some possible prompts that invoke the migration tool.

## Verify Aura-to-LWC Migration Completeness (`verify_aura_migration_completeness`)

The `verify_aura_migration_completeness` tool provides a completeness checklist to facilitate an Aura-to-LWC conversion.

To use this tool, ask about the LWC conversion result of an Aura component. Example prompts include:

- Audit these Aura components and produce an LWC migration completeness checklist with gaps and blockers.
- Validate parity between Aura and LWC versions; list missing features, events, and styling differences.
- Recommend replacements for Aura-only features (navigation, events, eval) using LWC-safe patterns.

The tool evaluates your LWC conversion and provides an assessment of your code, providing a checklist with recommendations. You also get a completeness metrics based on functional and UI parity, event handling, data binding, modularity, error handling, localization, security, performance, and other best practices. This tool can also be invoked from the [`orchestrate_lwc_component_creation` tool](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-lwc.md) when running an Aura-to-LWC migration.

**important:** When working with these tools using Agentforce Vibes Extension, you must enable the `a4d-general-rules-no-edit.md` and `a4d-lwc-rules-no-edit.md` global rules. The `a4d-general-rules-no-edit.md` rule is enabled by default. For more information on configuring rules in Agentforce Vibes, see [Agentforce Rules](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-rules.html) in the _Agentforce Vibes Extension Developer Guide_.


## Verify Lightning Out Migration (`guide_lo_migration`)

The `guide_lo_migration` tool provides guidance for Lightning Out (beta) to [Lightning Out 2.0](https://developer.salesforce.com/docs/platform/lwc/lightning-out/lightning-out-intro.md) migration, following a comprehensive workflow that covers architecture, lifecycle, and other patterns for the correct integration.

To use this tool, ask about migrating your Lightning Out code. Example prompts include:

- Evaluate this component for a Lightning Out 2.0 migration and identify any issues.
- Share instructions for Lightning Out 2.0 migration with event and styling recommendations
- Show me how to migrate this component to use Lightning Out 2.0 and explain the steps.

**See Also**

- [Salesforce DX MCP Server](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_mcp.htm)
- [LWC MCP Tools Reference](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-reference.md)
- [Use the Aura-to-LWC Migration Tools (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/mcp-aura.md)
- [Migrate Aura Components](https://developer.salesforce.com/docs/platform/lwc/migrate/migrate-introduction.md)
