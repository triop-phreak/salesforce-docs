---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a7b1c2fff241d06abb593f6c1f6bca0148ffa93df6886ac25f562958202231
title: Set Omnistudio Data Mappers to Use Managed Package Runtime and Objects (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_dms_use_managed_package_runtime_rollbackdrchanges.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_dms_use_managed_package_runtime_rollbackdrchanges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bb50157bc9681144fccb15e76a8a8540c75d42f266dd31845617ab916301113
description: For the managed package runtime, when the Managed Package Runtime setting and Omnistudio permission set licenses are enabled, Data Mappers use processes on the Salesforce platform. To have them use the Apex processes in the managed package runtime and custom objects, set RollbackDRChanges to true. Each setting applies to all instances of the Data Mapper component.
products:
  - Omnistudio
release: "264"
---
# Set Omnistudio Data Mappers to Use Managed Package Runtime and Objects (Managed Package)

For the managed package runtime, when the Managed Package Runtime setting and Omnistudio permission set licenses are enabled, Data Mappers use processes on the Salesforce platform. To have them use the Apex processes in the managed package runtime and custom objects, set RollbackDRChanges to true. Each setting applies to all instances of the Data Mapper component.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When this setting is set to true, Omnistudio uses processes for Data Mappers in the managed package runtime’s Apex namespace instead of the Salesforce platform. The namespace is based on the managed package installed:

- The Vlocity namespace with the Insurance, CME, or Public Sector managed package (`vlocity_ins`, `vlocity_cmt`, or `vlocity_ps`)
- The Omnistudio namespace with the Omnistudio Foundation Package

This setting applies to previewing Data Mappers in the managed package designer, as well as calling them from an API, Apex, a Lightning page, or a page in an Experience Builder Aura site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

This setting has no effect in standard runtime (when the Managed Package Runtime setting is disabled).

1. From Setup, open Omni Interaction Configuration.
2. Click **New Omni Interaction Configuration** to add a variable.
3. Add the following details.
    
    | Field | Definition |
    | --- | --- |
    | Label | RollbackDRChanges |
    | Name | RollbackDRChanges |
    | Value | true |
4. Save the new variable.