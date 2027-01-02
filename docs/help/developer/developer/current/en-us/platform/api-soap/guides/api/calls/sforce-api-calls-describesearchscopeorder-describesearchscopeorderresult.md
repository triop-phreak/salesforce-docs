---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15e70bc90c0f1d4fd5c9dd29c5343c349ddb95cfb0a695a44b507d321184ca48
title: DescribeSearchScopeOrderResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesearchscopeorder-describesearchscopeorderresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchscopeorder-describesearchscopeorderresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c66bb266490fe295a208f32688406c820f49e0f9f237ba3a1d32fa163794baa
products:
  - Salesforce Platform
---

# DescribeSearchScopeOrderResult

Returns an array of `DescribeSearchScopeOrderResult` objects.

The [`describeSearchScopeOrder()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchscopeorder.md) call returns an array of `DescribeSearchScopeOrderResult` objects. Each `DescribeSearchScopeOrderResult` object represents an object in the user’s global search scope. The list reflects the order of the objects in the user’s scope, including any pinned objects. The `DescribeSearchScopeOrderResult` object has the following properties.

| Name        | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `keyPrefix` | string | Three-character prefix code in the object ID. Object IDs are prefixed with three-character codes that specify the type of the object. For example, [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) objects have a prefix of `001` and [Opportunity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunity.htm) objects have a prefix of `006`. Note that a key prefix can sometimes be shared by multiple objects so it does not always uniquely identify an object. |
| `name`      | string | Name of the object. English only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
