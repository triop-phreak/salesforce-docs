---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a5a99a8dbd9e3f1efccc58366b935598b8b953f107c9fc63e457f7291f1c245
title: Media Type Directives and Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_services_schema_def_media_type_schema_directives.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_media_type_schema_directives.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3639348eeb4e0cfad35b243533179bd4b1e7feff3580ec532b1b14457492ab5
description: Learn about OpenApi 2.0 consumes/produces or OpenAPI 3.0 content media type schema directives.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Media Type Directives and Mapping

Learn about OpenApi 2.0 `consumes`/`produces` or OpenAPI 3.0 `content` media type schema directives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Unsupported schema directives invalidate the API spec registration.

Schema directives incompatible with a request body or response entity schema cause errors during callout.

You can register specifications with nonsupported or incompatible `consumes`, `produces`, or OpenAPI 3.0 content media type directives by mapping the media types to supported media types. For more information about media type mapping, see [What is Media Type Mapping?](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_media_type_schema_directives.htm&release=264.0.0&type=5).

Missing schema directives are defaulted to:

- `application/json`—if the request body or the response body schema is either an object or an array
- `text/plain`—if the request or response schema body is a primitive type such as a string or an integer number

If no request body parameter is defined for methods POST, PUT, and PATCH, form data request parameters are sent in the request body as `application/x-www-form-urlencoded`.

The applicable media type in the OpenAPI 2.0 `produces` list, OpenAPI 3.0 `response` schema media types, or a default (`application/json`, or `text/plain`), is set as the HTTP Accept header.

## What is Media Type Mapping?

You can map each nonsupported, custom media type instance (defined in your API spec) to a supported media type _of the same format_. Supported media types for both requests and responses are:

- `application/json`—Structured data in JSON format.
- `text/plain`—Unstructured data as plain text.
- `application/x-www-form-urlencoded`—URL encoded form.

For example, if your spec includes a customized media type `application/abc.api+json` and the formatting adheres to standard JSON formatting, then map this custom media type to `application/json`.

You can perform this mapping by either [Mapping Media Types During Registration](https://help.salesforce.com/s/articleView?id=platform.external_services_mime_type_mapping.htm&release=264.0.0&type=5) (the declarative, easy way) or by [Mapping Media Types with Metadata API](https://help.salesforce.com/s/articleView?id=platform.external_services_mime_type_mapping.htm&release=264.0.0&type=5) (which involves manual coding).

Custom media types with a supported media type suffix are recognized as one of the compatible supported media types. For example, a custom or vendor media type `application/vnd.api+json` with media type suffix json is recognized as `application/json`.

Supported media type suffixes:

- `json`—Structured data in JSON format.

For information about OpenApi 2.0 `consumes`/`produces` or OpenAPI 3.0 `content` media type schema directives, see [Schema Definition Support](https://help.salesforce.com/s/articleView?id=platform.external_services_intro_schema_definitions.htm&release=264.0.0&type=5 "Learn about External Services' schema limits and other considerations.").