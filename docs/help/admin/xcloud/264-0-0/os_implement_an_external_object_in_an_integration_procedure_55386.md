---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66ef24bfe4b0beeb33871f853a4a606ea77e3878aee8fdab76044912f0349f17
title: Implement an External Object in an Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_implement_an_external_object_in_an_integration_procedure_55386.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_implement_an_external_object_in_an_integration_procedure_55386.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ee42a139fb58fa4eba2675cf56da6d2cc1c19cf04d7e1d689bb19e2dd218979
description: To access external data, you can define an Integration Procedure that implements a Salesforce External Object.
products:
  - Omnistudio
release: "264"
---
# Implement an External Object in an Integration Procedure

To access external data, you can define an Integration Procedure that implements a Salesforce External Object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note This feature isn't available with the Omnistudio standard designer.

1. Create an Integration Procedure. For Type, specify VlocityExternalObject. For Subtype, specify the desired name for the external object.
2. In the Procedure Configuration section, define table and column settings. These are the same settings you can configure on the Salesforce External Object tab. For detailed information, refer to the Salesforce documentation: [Define External Objects](https://help.salesforce.com/articleView?id=external_object_define.htm&language=en_US) and [External Object Relationships](https://help.salesforce.com/articleView?id=external_object_relationships.htm&language=en_US).
3. Select **Activate**.
4. In Salesforce, go to the External Data Source tab and navigate to the VlocityExternalObject data source. Select **Validate and Sync**.
    
    If the operation succeeds, your new external object is now listed on the page.