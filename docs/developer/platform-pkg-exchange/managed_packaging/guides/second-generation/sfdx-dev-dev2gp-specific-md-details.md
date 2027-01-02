---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b71f9553a90a145760c33b029682cc7ef6564c35f0a4682305c889bfbe7dbf71
title: Behavior of Specific Metadata in Second-Generation Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/sfdx-dev-dev2gp-specific-md-details.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-specific-md-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08d56ea5824f3f7889998b6546aa5f6cc72b06683860ea6eda5bb3dd09fc232b
products:
  - AppExchange
---

# Behavior of Specific Metadata in Second-Generation Managed Packages

Learn how profiles and namespace visibility are handled for second-generation managed packages.

- **[Package Agentforce Metadata Components](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-packageable-agentforce-md.md)**


    Bring the power of conversational AI to your apps with Agentforce.

- **[Develop and Package Agent Templates Using Scratch Orgs](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-package-agent-templates.md)**


    At a high-level, agents are distributed by ISVs as agent templates. To package an agent template, you first create and test an agent in a namespaced scratch org. Then retrieve the agent to your Salesforce DX project, generate an agent template from the agent using Salesforce CLI, and finally package the agent template.

- **[MCP for Agentforce Metadata in Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-package-mcp-agentforce.md)**


    Bring the capabilities of your externally hosted Model Context Protocol (MCP) servers to Agentforce by configuring, securely packaging, and distributing your MCP server registration. Learn how to set up your Salesforce DX project and create the MCP server registration.

- **[Package Data Cloud Metadata Components](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-package-data-cloud.md)**


    Utilize the power of Data Cloud in your apps by including Data Cloud metadata in your managed packages. Working with Data Cloud metadata has some unique requirements. Review these details to understand how to work with Data Cloud metadata in your packages.

- **[Package a Custom Flow Connector as a 2GP Managed Package](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-package-custom-flow-connector.md)**


    Use custom flow connectors with MuleSoft Connector Builder to extend flows to any external service. Learn how to package a connector as a managed 2GP that you can list on AgentExchange or distribute privately.

- **[Protected Components in Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/pd-packaging-protected-components.md)**


    Developers can mark certain components as protected. Protected components can’t be linked to or referenced by components created in a subscriber org. A developer can delete a protected component in a future release without worrying about failing installations. However, after a component is marked as unprotected and is released globally, the developer can’t delete it.

- **[Metadata Access in Apex Code](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/packaging-metadata-in-apex.md)**


    Use the `Metadata` namespace in Apex to access metadata in your package.

- **[Permission Sets and Profile Settings in Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/pd-distribution-perm-sets-profile-settings.md)**


    Permission sets, permission set groups, and profile settings are all ways to grant permissions and other access settings to a package. Only use a profile setting if permission sets don’t support the specific access you need to grant. In all other instances, use permission sets or permission set groups.

- **[Protecting Your Intellectual Property](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/packaging-protect-ip.md)**


    The details of your custom objects, custom links, reports, and other installed items are revealed to installers so that they can check for malicious content. However, revealing an app’s components prevents developers from protecting some intellectual property.

- **[Call Salesforce URLs Within a Package](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/packaging-instanceless-url.md)**


    The URLs that Salesforce serves for a target org vary based on the org type and configuration. To build packages that support all possible URL formats, use relative URLs whenever possible. If your package functionality requires a full URL, use the Apex `DomainCreator` class to get the corresponding hostname. This method allows your package to work in all orgs, regardless of the org type and My Domain settings.

- **[Namespace-Based Visibility for Apex Classes in Second-Generation Managed Packages](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-namespace-visibility.md)**


    The `@NamespaceAccessible` makes public Apex in a package available to other packages that use the same namespace. Without this annotation, Apex classes, methods, interfaces, and properties defined in a second-generation managed package aren’t accessible to the other packages with which they share a namespace. Apex that is declared global is always available across all namespaces, and needs no annotation.

- **[Work with Services Outside of Salesforce](https://developer.salesforce.com/docs/platform/pkg2-dev/first-generation/packaging-external-services.md)**

- **[Package Connected Apps in Second-Generation Managed Packaging](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-connected-app.md)**


    Add a connected app to a second-generation managed package.

- **[Test and Respond to the New Order Save Behavior](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/sfdx-dev-dev2gp-order-save-behavior.md)**


    To make sure custom application logic works accurately on records associated with the Order object, turn on the Enable New Order Save Behavior setting, and test the behavior. We recommend that you support both the new and old order save behavior during testing.
