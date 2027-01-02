---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc4b0f2c2b3cad9972619142e026afad46e68626a5f13e4adbefcaea8f9f384f
title: Metadata API Support Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-support-policy.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-support-policy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93aa0882b6b3d843897cc60542a9ef76df820177362df21603cd05c78e3fef83
products:
  - Salesforce Platform
---

# Metadata API Support Policy

Salesforce supports previous versions of Metadata API. However, your new client applications should use the most recent version of the Lightning Platform Metadata API WSDL file to fully exploit the benefits of richer features and greater efficiency.

**Backward Compatibility**

Salesforce strives to make backward compatibility easy when using the Lightning Platform.

Each new Salesforce release consists of two components:

- A new release of platform software that resides on Salesforce systems
- A new version of the API

For example, the Spring '07 release included API version 9.0 and the Summer '07 release included API version 10.0.

We maintain support for each API version across releases of the platform software. The API is backward compatible in that an application created to work with a given API version will continue to work with that same API version in future platform software releases.

Salesforce does not guarantee that an application written against one API version will work with future API versions: Changes in method signatures and data representations are often required as we continue to enhance the API. However, we strive to keep the API consistent from version to version with minimal, if any, changes required to port applications to newer API versions.

For example, an application written using API version 9.0, which shipped with the Spring ’07 release, will continue to work with API version 9.0 on the Summer ’07 release, and on future releases beyond that. However, that same application might not work with API version 10.0 without modifications to the application.
