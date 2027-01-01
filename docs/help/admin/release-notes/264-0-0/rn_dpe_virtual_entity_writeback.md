---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18cff16b9b90cd828bca8e0b0ef7770c0b2ae9e8086c50221706dbefd33330d2
title: Send Data Transformation Results to Virtual Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_dpe_virtual_entity_writeback.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dpe_virtual_entity_writeback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d02b09eabc6ff3f5f2513f865e597b0a149f6fcb858008c0f167474bc387e45
description: Save the output of CRM Analytics or Data 360 runtime definitions to Apache HBase-backed virtual objects and view records in your Salesforce org. Previously, you could write back target data only to standard and custom objects.
products:
  - Cross Cloud
release: "264"
---
# Send Data Transformation Results to Virtual Objects

Save the output of CRM Analytics or Data 360 runtime definitions to Apache HBase-backed virtual objects and view records in your Salesforce org. Previously, you could write back target data only to standard and custom objects.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Data Processing Engine is available.

**How:** In your definition, add a Writeback object node with an Apache HBase-backed virtual object as the target object. To match records correctly, choose the virtual object's external ID field as the mapping field.