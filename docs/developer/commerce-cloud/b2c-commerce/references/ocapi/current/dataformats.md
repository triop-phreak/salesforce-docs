---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e510895015913e0c8255b06dd829344f31391374210b2ac4b1d0d9ae006f6f4
title: OCAPI Resource Data Formats
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/references/ocapi/current/dataformats.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-commerce-ocapi/dataformats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90291577b7fb8b9287deb98dc30db4d7611a278ec938050201b1ff7962a295aa
products:
  - B2C Commerce
---
# OCAPI Resource Data Formats

The Open Commerce API currently supports one data format for resources: JSON. JSON is the default format. XML is not supported as data format for resources any longer.

How you specify a format depends on the underlying HTTP method. For GET requests, you provide a value for the URL request parameter `format` (valid value is json). For POST, PUT, and PATCH requests, you provide a value for the HTTP header `content-type` (valid value is application/json). The HTTP header `content-type` has precedence over the URL request parameter `format`.

**note:** The Open Commerce API supports character encoding in UTF-8 only.
