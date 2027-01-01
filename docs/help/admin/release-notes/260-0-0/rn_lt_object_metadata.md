---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2bb2e2ab6d848bd9905fef4766cca6465830666f04e73a167ef486e3020f715
title: Define Object-Based Custom Lightning Types with JSON Schemas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_lt_object_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lt_object_metadata.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23a3d55f47550419fad989bd0e8f2f3453ac349e21a9e70abd0c74877586ffec
description: Create LightningTypeBundle metadata to define data structures by using JSON Schema. Build flexible, object-based types for use in Experience Builder, Prompt Builder, and other supported Salesforce applications. Define schemas directly in the metadata to simplify development and deployment.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Define Object-Based Custom Lightning Types with JSON Schemas

Create LightningTypeBundle metadata to define data structures by using JSON Schema. Build flexible, object-based types for use in Experience Builder, Prompt Builder, and other supported Salesforce applications. Define schemas directly in the metadata to simplify development and deployment.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available on a rolling basis starting the week of February 9, 2026.

**How:** When you create a LightningTypeBundle component, use the schema.json file to specify the properties. Ensure this file doesn’t reference an Apex class via the `lightning:type` keyword when you define the structure manually.

#### See Also

- [_Lightning Types Developer Guide_: Get Started with Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html)
- [_Lightning Web Components Developer Guide_: Create a Custom Property Editor or Type for a Custom Component in Experience Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-experience-cloud-custom-property-editor-type.html)