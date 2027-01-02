---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 795dbd757f70831f1126c66a1b45e512fe5f1512f882a23cb87b82a116c77c32
title: filterGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_filter_groups.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_filter_groups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcee8803c42e2cf1c51c727bf1b2fe18edf8e29dc9d5e27bc4bf15f11894cb1d
products:
  - Salesforce Platform
---
# `filterGroup`

Use the `filterGroup` parameter in a request URL or in a request body to specify whether to return a small, medium, or big group of properties. The `filterGroup` property is available in API version 29.0 and later.

**note:** The `filterGroup` parameter is supported for JSON only.

Every property in every response body is assigned a group size.

- `Big`—The default size. Includes every property in a response body, including those marked `Big`, `Medium`, and `Small`.
- `Medium`—Includes properties marked `Medium` and `Small`.
- `Small`—The smallest response size. Includes only properties marked `Small`.

**note:** The size assignments are visible only in the documentation. They aren’t visible in the response bodies.

When a request includes a `filterGroup`, the response body only includes properties that are part of the specified group.

Things to know about using filter groups:

- The default `filterGroup` size is `Big`.
- Each filter group size assigned to a property has an API version. In future API versions properties may move to different filter groups.
- Filter groups affect all HTTP verbs except DELETE and HEAD.
- You can use a `filterGroup` parameter on any request URL, including subrequests in a batch request body, unless otherwise stated.
- You can use a `filterGroup` parameter in conjunction with either an `include` or an `exclude` filter parameter to change the set of properties returned. The resulting set is a union of the two sets.

## Using a `filterGroup` parameter with an `include` or `exclude` parameter

Requests can contain a `filterGroup` parameter and group size value, and either an `include` or an `exclude` filter parameter and value on the URL. This is also true for subrequests in a [generic batch request](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Batch-Resources).

When a request (or a subrequest) contains both a `filterGroup` parameter and an `include` parameter, the response always includes the properties specified by the `include` parameter.

When a request (or a subrequest) contains both a `filterGroup` parameter and an `exclude` parameter, the response always excludes the properties specified by the `exclude` parameter.

In this table, read a row from left to right to see whether the property is included in the response.

| `include` Filter Provided in Request | Property Provided in `include` Filter in Request | `exclude` Filter Provided in Request | Property Provided in `exclude` Filter in Request | `filterGroup` Provided in Request | Property Provided in `filterGroup` in Request | Property Included In Response |
| ------------------------------------ | ------------------------------------------------ | ------------------------------------ | ------------------------------------------------ | --------------------------------- | --------------------------------------------- | ----------------------------- |
| Yes                                  | No                                               | No                                   | No                                               | No                                | No                                            | **No**                        |
| Yes                                  | Yes                                              | No                                   | No                                               | Yes or No                         | Yes or No                                     | **Yes**                       |
| No                                   | No                                               | Yes                                  | No                                               | No                                | No                                            | **Yes**                       |
| No                                   | No                                               | Yes                                  | No                                               | Yes                               | No                                            | **No**                        |
| No                                   | No                                               | Yes                                  | Yes                                              | Yes or No                         | Yes or No                                     | **No**                        |
| No                                   | No                                               | No                                   | No                                               | Yes                               | No                                            | **No**                        |
| No                                   | No                                               | No                                   | No                                               | Yes                               | Yes                                           | **Yes**                       |
| Yes                                  | Yes or No                                        | Yes                                  | Yes or No                                        | Yes or No                         | Yes or No                                     | **Error (400)**               |
