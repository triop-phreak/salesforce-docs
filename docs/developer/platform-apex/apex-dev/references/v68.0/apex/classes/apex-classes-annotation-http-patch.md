---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d216f76e0f7c16e4e76981d764b2f71733e8ce76828380f374ed7806e5dc0e76
title: HttpPatch Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/classes/apex-classes-annotation-http-patch.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-http-patch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bef5afb0c68462a5f7c2e086d384cdde5939d53ec4cf757b4c06f32d97dc4b0d
products:
  - Salesforce Platform
---

# HttpPatch Annotation

The `@HttpPatch` annotation is used at the method level and enables you to expose an Apex method as a REST resource. This method is called when an HTTP `PATCH` request is sent, and updates the specified resource.

To use this annotation, your Apex method must be defined as global static.
