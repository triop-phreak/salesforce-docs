---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9b65cdd51299efdabf5e838ca98c6bed8c8f0dcdd8c83f57bc7595bdf4b1d16
title: Custom Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/custom-objects/sforce-api-custom-objects-list.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/custom-objects/sforce-api-custom-objects-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: deae7620b7b03f049cb5f169f0cfbc4df6a7e516fa6c679208e275a3652d6ec1
products:
  - Salesforce Platform
---

# Custom Objects

This section provides details on custom objects, entities that support custom objects, and their standard fields.

When you create or enable features for a custom object, Salesforce creates entities to support your custom object. For example, when you enable sharing rules for a custom object, Salesforce creates a _MyObjectName_\_\_Share object.

To verify the complete list of fields for an object or entity, you can use a describe call from the API, or inspect with an appropriate tool, for example, inspecting the WSDL or using a schema viewer.

- **[FSL\_\_Time_Dependency\_\_c](https://developer.salesforce.com/docs/platform/object-reference/references/custom-objects/sforce-api-objects-fsl__time-dependency__c.md)**


    Represents a dependency between two service appointments. This object is used to define scheduling relationships between two appointments. It allows you to determine the order and timing in which dependent appointments should be scheduled.

- **[Custom Metadata Type\_\_mdt](https://developer.salesforce.com/docs/platform/object-reference/references/custom-objects/sforce-api-objects-custommetadatatype__mdt.md)**


    Represents a custom metadata record. This object is available in API version 34.0 and later.

- **[Custom Object \_\_c \_\_c](https://developer.salesforce.com/docs/platform/object-reference/references/custom-objects/sforce-api-objects-custom-object__c.md)**


    Represents a custom object.

- **[Custom Object\_\_Feed](https://developer.salesforce.com/docs/platform/object-reference/references/custom-objects/sforce-api-objects-customobject__feed.md)**


    Represents the feed, specifically posts and feed-tracked changes, on a custom object.
