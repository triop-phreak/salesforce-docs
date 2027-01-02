---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1cad0d01c6bb383d540be2e2681fec917f56dbbf176fc3b474c5ba11920bc980
title: Azure Key Vault Properties Provider 2.2
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/azure-key-vault-properties-provider-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/azure-key-vault-properties-provider-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ab7ebfc15dff672d948af7d7f46a3eb59d17620a6db5461a1712cd216afb6a14
description: MuleSoft Documentation Site
products:
  - Azure Key Vault Properties Provider
release: "2.2"
latest: true
---
---
product: Azure Key Vault Properties Provider
version: 2.2
is-latest-version: true
---

# Azure Key Vault Properties Provider 2.2

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Azure Key Vault Properties Provider is a configuration that enables you to retrieve your secrets
from a secure Azure cloud service before your Mule app runs.

For information about compatibility and fixed issues, refer to the Azure Key Vault Properties
Provider Release Notes.

## Before You Begin

To use this properties provider, you must be familiar with:

- The Azure Key Vault API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Mule Enterprise Edition

- Credentials to access the Azure Key Vault target resource

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

## Common Use Cases for the Properties Provider

With Azure Key Vault Properties Provider, secrets can be retrieved in the pre-runtime phase, which
means secrets are populated before the Mule app is deployed.

## Connection Types

Connectors can use the Azure Key Vault Properties Provider in their configuration. In the
configuration, use the `${azure-key-vault-properties-provider::secret::yourSecret}` structure to
retrieve a secret from Azure Key Vault. Here is an example:

![Example of a connector using Azure Key Vault Properties Provider in configuration window](/mulesoft/current/en-us/azure-key-vault-properties-provider-connector/latest/_images/properties-provider-example.png)

> [!NOTE] This example shows the legacy secret format
> `${azure-key-vault-properties-provider::secret::yourSecret}`, which applies to a single properties
> provider configuration. If your Mule app defines multiple configurations, use the namespaced
> format `${azure-key-vault-properties-provider::configName::secret::yourSecret}` instead.

Starting in version 2.2.0, you can define more than one Azure Key Vault Properties Provider
configuration in the same Mule app, with each configuration connecting to a different key vault. To
retrieve a secret from a specific vault, reference the secret using the configuration name as a
namespace, in the format `${azure-key-vault-properties-provider::configName::secret::yourSecret}`,
where `configName` is the value of the `name` attribute of the properties provider configuration.
For more information, refer to
[Azure Key Vault Properties Provider Reference](https://docs.mulesoft.com/azure-key-vault-properties-provider-connector/latest/azure-key-vault-properties-provider-reference).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [Azure Key Vault Properties Provider Reference](https://docs.mulesoft.com/azure-key-vault-properties-provider-connector/latest/azure-key-vault-properties-provider-reference)

- [Salesforce Help](https://help.salesforce.com)
