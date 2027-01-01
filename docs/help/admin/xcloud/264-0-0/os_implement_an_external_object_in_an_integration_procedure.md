---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8324d4447a1ff72ad0edcda26f62669d2e719437aedf817ce19dbf6a133ca2df
title: Implement an External Object in an Integration Procedure (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_implement_an_external_object_in_an_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_implement_an_external_object_in_an_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81c56ff67265f4e4c99dd9e12f40b40043ad6946c77ca192b2a04266be72821f
description: For the managed package runtime, to access external data, you can define an Integration Procedure that implements a Salesforce External Object.
products:
  - Omnistudio
release: "264"
---
# Implement an External Object in an Integration Procedure (Managed Package)

For the managed package runtime, to access external data, you can define an Integration Procedure that implements a Salesforce External Object.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Create an Integration Procedure. For Type, specify VlocityExternalObject. For Subtype, specify the desired name for the external object.
2. In the Procedure Configuration section, define table and column settings. These are the same settings you can configure on the Salesforce External Object tab. For detailed information, refer to the Salesforce documentation: [Define External Objects](https://help.salesforce.com/articleView?id=external_object_define.htm&language=en_US) and [External Object Relationships](https://help.salesforce.com/articleView?id=external_object_relationships.htm&language=en_US).
3. Click Activate.
4. In Salesforce, go to the External Data Source tab and navigate to the VlocityExternalObject data source. Click Validate and Sync.
    
    If the operation succeeds, your new external object is now listed on the page.