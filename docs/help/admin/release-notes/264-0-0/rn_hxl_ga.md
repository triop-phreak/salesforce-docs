---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 828d03a876f94b7ccb5633ed09367fa83d57a7570d517d3d8cc75c267f3984f5
title: Write Once and Render Native UI on Multiple Surfaces (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_hxl_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_hxl_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbd08bdab4be3b1298a036739e2da91404e99ec5b9bbc9e40b8b40e03ade0136
description: Define your logic and intent once in Salesforce, and Headless Experience Layer (HXL) automatically creates a rich UI experience in the native format of any supported target surface. Users and customers interact with your org's data, context, and business logic without special integrations or a reduced UI experience.
products:
  - Cross Cloud
release: "264"
---
# Write Once and Render Native UI on Multiple Surfaces (Generally Available)

Define your logic and intent once in Salesforce, and Headless Experience Layer (HXL) automatically creates a rich UI experience in the native format of any supported target surface. Users and customers interact with your org's data, context, and business logic without special integrations or a reduced UI experience.

This feature, now generally available, includes some changes since the beta release.

- To render MCP server tool output in a widget, the beta release required two object-based custom Lightning types. The generally available release requires one. Rendering Agentforce action output still requires one Apex-based custom Lightning type. Object-based custom Lightning types created during beta for MCP remain backward compatible.
- The Headless Toolkit App is replacing External Client Apps (ECA) for providing external agents with access to Salesforce orgs. You can continue to use ECAs created during the beta. Newly connected agents use the Headless Toolkit App.
- Make widgets available to a global audience when you add localized labels and locale-aware data formatting.
- Render HXL widgets on Enhanced Chat v2 via Service Agent actions. Widgets support localization, formulas, and buttons that open links or send messages back to the agent.
- Render HXL widgets natively on mobile surfaces through Salesforce employee and service agents.
- Keep your widgets visually consistent across surfaces where HXL renders them by creating a brand at the widget level in HXL Widget Builder (Beta). Your brand then cascades as a theme across all requested components and applies to all HXL surfaces.
- Render HXL widgets in Microsoft Teams through Agentforce actions. See [Salesforce for Microsoft Teams (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.msteams_setup.htm&type=5&language=en_US).
- Use the `experience-lwc-widget-migrate` skill to convert your Lightning web components to HXL widgets in Agentforce Vibes.
- To learn about changes to HXL components, see the [HXL Playground changelog](https://www.headlessexperiencelayer.com/#components/changelog).

**Where:** This change applies to Lightning Experience, and all Salesforce editions.