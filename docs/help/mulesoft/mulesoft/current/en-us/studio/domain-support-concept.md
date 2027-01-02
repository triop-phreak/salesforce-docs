---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 45d35b982cba16df13c6e786b953bd3608b5d71d34b37b09fadfac6d3962d7c9
title: Share Global Configurations Between Mule Applications with Domains
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/domain-support-concept.md
canonical_url: https://docs.mulesoft.com/studio/domain-support-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8ec90f69e73e586c51ca8b2da8383bb74f9399216e8ba028399e2a070e4f00c6
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Share Global Configurations Between Mule Applications with Domains

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Studio allows you to create, edit and maintain Mule domains to share global configurations
between different Mule applications implementing the same domain.

The Mule Domain configuration editor shows two different tabs:

- Global Elements  
  Here you can define the global configurations that your domain makes available for other
  applications to reuse.

- Configuration XML  
  This tab allows you to edit your Mule Domain configuration XML code using autocomplete.

All modules inside a Mule Domain are automatically inherited by all Mule applications under it.  
Module versioning between your Mule domain and you applications must be consistent. It is not
possible to add a module to your Mule Application if such module already exists in your Mule domain.

Mule domains must be either available in your Studio Workspace or deployed in the Nexus repository
declared in your application’s POM file.

When a Mule domain is installed in your Nexus repository, and you configured it as a dependency on
your Mule application, Anypoint Studio can automatically resolve your Mule domain’s modules and add
them to your application project. However, when working with remote Mule Domain projects from
Anypoint Studio keep in mind the following restrictions:

- You can’t edit the global elements of a remote Mule domain.

- You can’t edit the modules of a remote Mule domain.

- You can’t run a Test Connection from a global element defined in your remote Mule domain.

Domains are only editable when they are open projects in your workspace.

## See Also

- [To Design Mule Domains](https://docs.mulesoft.com/studio/domain-studio-tasks)

- [To Add Modules to Your Project](https://docs.mulesoft.com/studio/add-modules-in-studio-to)
