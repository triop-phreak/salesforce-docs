---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7042a055ff68fabfd82061a72fb157a4598affc5f3379b1cba8e6b1cc02087f1
title: ServiceResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkfsl-sforce-api-objects-serviceresource.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkfsl-sforce-api-objects-serviceresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b7351ecc686f09242367abb6163d3c9d182259e64aeb4b190c89f33f7f4f408
products:
  - Work.com
---

# ServiceResource

Represents a user who can accept shifts. Data is imported from employee records to create User and Service Resource records. Service Resources are linked to Service Territories through their Service Territory Membership. This object is available in API version 38.0 and later.

For standard fields on the ServiceResource object, see [Object Reference - ServiceResource](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_serviceresource.htm).

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Custom Fields

| Field                  | Type      | Properties                                    | Description                                                                                    |
| ---------------------- | --------- | --------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| wkfsl\_\_Employee\_\_c | reference | Create, Filter, Group, Nillable, Sort, Update | Employee information for this resource. This field is available in API version 48.0 and later. |
