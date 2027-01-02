---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c928af387be1de8ba9eefd766aa92f0443d6065a5ba0cf9874f24d547269f2f
title: Considerations for CRUD Operations in Active Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-crud-operations.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-crud-operations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e475834a9ab26798f054941abe890d1142bf2250a2cfe63b37e9ca6bbeef2dd
products:
  - Salesforce Platform
---

# Considerations for CRUD Operations in Active Orgs

CRUD operations on most Tooling API objects are allowed in active orgs in API version 41.0 and later, just as they are in other kinds of orgs. However, for performance reasons you can’t perform CRUD operations in an active org for some Tooling API objects.

CRUD operations on the following Tooling API objects in an active org generate the error `Save or update not supported in active organizations.`

- ApexClass
- ApexComponent
- ApexPage
- ApexTrigger
- CustomField
- CustomObject
