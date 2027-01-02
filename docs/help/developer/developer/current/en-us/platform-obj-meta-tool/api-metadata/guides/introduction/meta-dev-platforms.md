---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f94b6795b34b18810cc8774b6122a63151861844ec8dc5c577bf72bd72f85fc
title: Development Platforms
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-dev-platforms.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-dev-platforms.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d1920c68591ec30480ddd53e109563a5c70c5310c0e384af27c06704e08d946
products:
  - Salesforce Platform
---

# Development Platforms

Metadata API supports both file-based and CRUD-based development.

## File-Based Development

The declarative or file-based asynchronous Metadata API [`deploy()`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html) and [`retrieve()`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html) operations deploy or retrieve a `.zip` file that holds components in a set of folders, and a manifest file named `package.xml`. For more information, see [Deploying and Retrieving Metadata](https://developer.salesforce.com/docs/platform/api-metadata/using/file-based.md). The easiest way to access the file-based functionality is to use the Salesforce Extensions for Visual Studio Code or Salesforce CLI.

## CRUD-Based Development

The [CRUD Metadata API calls](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-crud-based-calls-intro.html) act upon the metadata components in a manner similar to the way synchronous API calls in the _enterprise WSDL_ act upon objects. For more information about the enterprise WSDL, see the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).
