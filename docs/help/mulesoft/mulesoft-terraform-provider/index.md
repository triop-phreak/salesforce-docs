---
product: MuleSoft Terraform Provider
---

# MuleSoft Terraform Provider

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The MuleSoft Terraform provider enables you to manage MuleSoft resources using Infrastructure as
Code (IaC).

Use this provider to provision and manage MuleSoft resources declaratively through Terraform
configuration files.

The provider supports infrastructure and platform configuration across CloudHub 2.0, API Manager,
Access Management, Secrets Manager, Anypoint Exchange, MCP servers, and A2A instances.

## Key Capabilities

- Manage CloudHub 2.0 resources, including private spaces, network configuration, ingress and egress
  rules, VPN connections, TLS contexts, and transit gateway connections.

- Create and manage Managed Omni Gateway instances in CloudHub 2.0 private and shared spaces.

- Register and manage Self-Managed Flex Gateway instances running on your own infrastructure.

- Manage Access Management resources, including business groups, teams, roles, and connected apps.

- Configure Secrets Manager resources, including secret groups, certificates, keystores,
  truststores, and shared secrets.

- Create and manage API Manager resources, including API instances and SLA tiers.

- Publish and manage Anypoint Exchange assets as part of your IaC pipeline.

- Create and manage MCP servers, MCP bridges, and A2A instances.

- Apply API, MCP, and A2A policies declaratively.

## Terraform Integration with MuleSoft

The MuleSoft Terraform provider enables a declarative approach to managing platform resources.

Instead of configuring resources through the UI or API calls, you define the desired state in
Terraform configuration files. Terraform then provisions and updates resources to match that state.

This approach helps ensure consistency across environments and supports version-controlled
configuration management.

The provider supports GitOps-based workflows, so you can manage MuleSoft resources alongside your
cloud infrastructure resources.

The provider integrates with Terraform workflows and can be used together with cloud providers such
as AWS, Azure, and Google Cloud.

## See Also

- [Install and Configure the Terraform Provider](install-configure)

- [How the Provider Works](how-provider-works)

- [Resources](resources)
