---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f981ae5b6691d191426eac04710d6790e3c4c1e7c6a6febc56a6bd6d4dd1b4c
title: Build Client Applications for Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-quickstart.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36b58b83ef91cf3060585f4f2c0f61354720a9ac32298352444829249bf71155
products:
  - Salesforce Platform
---

# Build Client Applications for Metadata API

Use Metadata API to retrieve, deploy, create, update, or delete customizations for your org. The most common use is to migrate changes from a sandbox or testing org to your production environment. Metadata API is intended for managing customizations and for building tools that can manage the metadata model, not the data itself.

Salesforce CLI automates the underlying calls of Metadata API. However, you can use these calls directly with your own client application. This guide gives you all the information you require to start writing applications that directly use Metadata API to manage customizations for your organization. It shows you how to get started with File-Based Development. For an example of CRUD-Based Development, see [Java Sample for CRUD-Based Development with Synchronous Calls](https://developer.salesforce.com/docs/platform/api-metadata/using/meta-calls-intro.md).
