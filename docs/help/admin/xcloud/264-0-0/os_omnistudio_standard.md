---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e344b37540ee3e6b28db757ed6d099083a66adf4c88da21415a91b19fe7c2951
title: Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 615680f1e230a9f3cf736c3e064faa1345d3a35e5d989c6f15ab2eb3d9d6e621
description: Omnistudio provides a suite of services, components, and data model objects that combine to create Industry Cloud applications. Create guided interactions using data from your Salesforce org and external sources. Omnistudio is available to select Industry Cloud customers.
products:
  - Omnistudio
release: "264"
---
# Omnistudio

Omnistudio provides a suite of services, components, and data model objects that combine to create Industry Cloud applications. Create guided interactions using data from your Salesforce org and external sources. Omnistudio is available to select Industry Cloud customers.

This document applies to Omnistudio on standard runtime with the standard designer or managed package designer. Any differences in behavior or options are specified in the respective sections of the designers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Omnistudio uses the standard runtime and objects. If you're using Omnistudio with custom objects and the managed package runtime, see [Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_for_vlocity.htm&type=5&language=en_US).

## What Can You Do with Omnistudio?

Contain the user-interaction logic with [Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&release=264.0.0&type=5 "Omniscripts help you create dynamic customer interactions with low code and deploy them to multiple channels and devices. You can create an Omniscript and then deploy it on a Salesforce application, a mobile device, an Experience Cloud site, or a web page.").

Transfer and transform data between Salesforce and the Omniscripts, Flexcards, and Integration Procedures tools with [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&release=264.0.0&type=5 "Use Omnistudio Data Mappers to declaratively retrieve, write, and modify data between Salesforce and other Omnistudio components. While you can process data with custom code (such as Apex classes), Omnistudio Data Mappers are faster to build, easier to update, and simpler to manage. They’re also reusable, helping you to move solutions quickly from development to production.").

Bundle server-side data integration operations for efficiency and reuse with [Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&release=264.0.0&type=5 "Use Omnistudio Integration Procedures to declaratively automate data interactions between Salesforce and external third-party applications. Integration Procedures handle complex data transformations, API calls, and event-driven automation, and they can execute multiple actions in a single server call.").

Display data and launch actions with [Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&release=264.0.0&type=5 "Build industry-specific UI components and applications on the Salesforce platform by creating Omnistudio Flexcards in a visual editor. Show Salesforce object information with clickable actions that adapt to the context and type of data, helping your team handle tasks more efficiently. Flexcards are built with the Lightning Component framework.").