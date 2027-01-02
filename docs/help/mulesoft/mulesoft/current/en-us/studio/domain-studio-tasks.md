---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ee937a1fff357301fdf0e1be7441897f3666bf8b90cea0a3f9e9ea7385119e72
title: Create a Mule Domain Project and Associate Your Applications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/domain-studio-tasks.md
canonical_url: https://docs.mulesoft.com/studio/domain-studio-tasks
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 81646f26d40edd2e56875564f5735db0d307dca62644dca785f726cab856303c
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Create a Mule Domain Project and Associate Your Applications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Create a Mule domain project in Anypoint Studio and associate your Mule applications with it.
Applications that use the same domain share its global configurations.

## Create Mule Domains

1.  Go to File > New > Mule Domain Project.  
    You can also right click in your Package Explorer view and select New > Mule Domain Project.

2.  Set a name for your project.  
    This is also the artifactId of your domain’s POM file.

When editing your Mule domain, all related applications in your classpath get updated accordingly.

## Associate a Mule Application to a Mule Domain

1.  Right click your Mule application project in your Packager Explorer view.

2.  Select Mule and Open Mule Project Properties.

3.  Select your domain project from the Domain drop-down menu.

    > [!TIP] The drop-down menu only displays Mule domain projects in your workspace.  
    > To point to an external domain in a remote M2 repository click Custom…​ and configure your
    > domain coordinates.

Keep in mind that the Mule domains must be either available in your Studio Workspace or installed in
the repository declared on your application project.

## Install your Mule Domain in an M2 Repository

1.  In a terminal, cd into your domain project’s folder.

2.  Type `mvn clean install`.

## See Also

- [Add Modules to Your Project](https://docs.mulesoft.com/studio/add-modules-in-studio-to)
