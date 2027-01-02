---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 752481714aa35a431dde0a8f52c6b3e2af3a3e69ffd4911441b7384ac7c9892c
title: Creating a New Policy Project
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/pdk/latest/policies-pdk-create-project-overview.md
canonical_url: https://docs.mulesoft.com/pdk/latest/policies-pdk-create-project-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e76bbd9dbe38a99216b1f520c9e27b472695952eef1231d249e9a6138f3fc33
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.11"
latest: true
---
---
product: Omni Gateway Policy Development Kit (PDK)
version: 1.11
is-latest-version: true
---

# Creating a New Policy Project

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The source code for Omni Gateway Policy Development Kit (PDK) policies is comprised of two versioned
parts:

- **Definition**: The policy’s metadata and configuration properties. The definition contains the
  policy’s parameters specified in `gcl.yaml` and the related JSON schema. It does not contain the
  code that runs at runtime.

- **Implementation**: The policy’s runtime behavior. It is the code (Rust, compiled to WebAssembly)
  that runs on Omni Gateway when the policy is applied. The implementation uses the definition so
  its configuration matches the schema’s parameters and publishes a separate Exchange asset that
  gateways use to execute the policy.

PDK enables you to version and manage the two parts of the policy source code using two project
models:

- Unified-Model (Regular) Policy: The policy definition and implementation are versioned together
  and share a version number. When you publish the policy, the definition and implementation are
  published together.

- Split-Model Policy: The policy definition and implementation are versioned separately. When you
  publish the policy, the definition and implementation are published separately. This enables you
  to update the policy implementation for bug fixes or performance updates without updating the
  policy definition.

To create a new policy project, choose the project model that best fits your needs:

- [Creating a Unified-Model Policy Project](https://docs.mulesoft.com/pdk/latest/policies-pdk-create-project)

- [Creating a Split-Model Policy Project](https://docs.mulesoft.com/pdk/latest/policies-pdk-create-project-split)
