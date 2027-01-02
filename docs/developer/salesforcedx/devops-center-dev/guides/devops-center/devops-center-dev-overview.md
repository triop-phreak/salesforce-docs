---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0dd416119ffb1afce66f68d6bf86af73676e612df560ba7a42a4f3d5a3a85d8
title: DevOps Center Developer Guide
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/devops-center-dev/guides/devops-center/devops-center-dev-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43268fca6b99b7df627a268650a8405c99bb9eb644490a31dd841a236d14d024
products:
  - Salesforce Platform
---

# DevOps Center Developer Guide

This guide describes the DevOps Center object model and provides reference information for the custom objects.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Enterprise**, **Performance**, **Professional**, **Unlimited**, and **Developer** Editions.|
|Inoperable in: **Government Cloud**. Although DevOps Center appears in the Setup menu, don’t enable or install it because it won’t operate properly.|
|Not available in: **EU Operating** Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. DevOps Center *is* supported in orgs in the EU that are not part of EU OZ, per standard product terms and conditions.|

Salesforce DevOps Center provides an improved experience around change and release management that brings DevOps best practices to your development team, regardless of where you fall on the low-code to pro-code spectrum. All developers can work together to deliver value to customers in a repeatable and scalable way, whether you use declarative builders, write code in Salesforce Extensions for VS Code, leverage the power and flexibility of Salesforce CLI, or all three.

-   **[DevOps Center Release Notes](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-relnotes.md)**  


    The DevOps Center team releases new features, product enhancements, and bug fixes on a regular basis.

-   **[Understand the DevOps Center Data Model](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-datamodel.md)**  


    The DevOps Center object model consists of custom objects that are created when you install the DevOps Center managed package in an org. The top object is Project, which is the direct or indirect parent of almost all other objects. The only exception is Repository, which one or more projects reference.

-   **[DevOps Center Custom Objects](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-customobjects.md)**  


    The DevOps Center data model includes several custom objects.

-   **[DevOps Center Custom Field on the User Standard Object](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-standardobjects.md)**  


    The DevOps Center data model uses the User standard object and adds this custom field.

-   **[DevOps Center Custom Platform Events](https://developer.salesforce.com/docs/platform/devops-center-dev/guide/devops-center-dev-platformevents.md)**  


    DevOps Center generates platform events for work items as they move through the development and promotion lifecycle.


**See Also**  


-   [*Salesforce Help*: Manage and Release Changes Easily and Collaboratively with DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_overview.htm&type=5)
-   [*Salesforce Help*: Install and Configure DevOps Center](https://help.salesforce.com/s/articleView?id=platform.devops_center_setup.htm&type=5)

