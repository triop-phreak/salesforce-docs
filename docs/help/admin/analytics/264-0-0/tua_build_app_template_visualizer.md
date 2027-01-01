---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18308cf008c5611a35783aa60968c92c7c2b2957da14443b90ea47201e4b745c
title: Template Chains and Rules in Template Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_build_app_template_visualizer.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_visualizer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36c5fc11552fc60021feac2e7ec0cdebce8aba96ef8c876609290ad7d3530680
description: Visualize how a Tableau Next app template uses chains and rules to make runtime decisions based on configuration options and the subscriber org.
products:
  - Tableau Next
release: "264"
---
# Template Chains and Rules in Template Builder

Visualize how a Tableau Next app template uses chains and rules to make runtime decisions based on configuration options and the subscriber org.

The template builder renders chain and rule JSON files as visual representations of their definitions and dependencies. Use the representations to understand what a template does during app creation and updates. The representations are read only, so you can't edit chains or rules in the template builder.

## Template Chains

A chain defines the order in which the template creates, updates, or deletes an app's assets. Each node represents a task, such as `DashboardUpsert` or `WorkspaceUpsert`, and identifies its dependencies and `runAs` identity. At runtime, a chain can exclude an asset from the app creation process based on configuration responses. The asset remains in the template but isn't created in the subscriber org.

The order of tasks in a chain matters. For example, a chain creates a workspace before it creates a dashboard that depends on the workspace. Every generated template includes default chains for creating and updating the app.

The **Chains** page shows the template’s create and update chains. View each chain as a graphical list of tasks and dependencies or as raw JSON.

![The Chains page for a Tableau Next app template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_view_chains.png)

To modify a chain, download the template, edit the chain JSON file, and upload the updated template.

For more information about chain files, see the [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-chains-overview.html).

## Template Rules

Rule files tell the server-side transformation engine how to modify asset JSON files at run time based on a user's configuration responses. The engine uses find-and-replace logic to transform static, tokenized JSON into assets configured for the subscriber org. For example, a rule can replace a token in a dashboard JSON file with a value from a configuration response before creating the dashboard in the subscriber org.

Generated templates don't include default rules. To create or modify rules, download the template, edit the rule JSON files, and upload the updated template. After you upload the template, its rules appear on the **Rules** page.

View rules by the asset type that they apply to or by the rule file that defines them (1). The **Macros** tab shows reusable rule definitions in the template (2), and the **Constants** tab shows fixed values that rules can reuse (3).

![The Rules page for a Tableau Next app template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_view_rules.png)

![The macros tab on the Rules page for a Tableau Next app template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_view_rules_macros.png)

![The constants tab on the Rules page for a Tableau Next app template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_templates_view_rules_constants.png)

For more information about rules and macros, see the [Work with App Template Framework Rules](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-overview.html).