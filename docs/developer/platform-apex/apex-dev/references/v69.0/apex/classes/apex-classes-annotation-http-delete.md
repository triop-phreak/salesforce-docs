---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fcbbe722517cbb7b2455ddf0b11e9f9e6022b8c2b751b98c6770c8bc569ddf3
title: HttpDelete Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-annotation-http-delete.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-http-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db8b6fdbb012eebfc32b64d582a66ecfa90f57efe831dfa8009728a04c44ccae
products:
  - Salesforce Platform
---

# HttpDelete Annotation

The `@HttpDelete` annotation is used at the method level and enables you to expose an Apex method as a REST resource. This method is called when an HTTP `DELETE` request is sent, and deletes the specified resource.

To use this annotation, your Apex method must be defined as global static.
